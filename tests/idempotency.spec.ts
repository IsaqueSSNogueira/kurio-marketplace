import { test, expect, type Page } from "@playwright/test";

import {
    prepareMockEnvironment,
    waitForMockEnvironment
} from "./helpers/mocks";

import { loginUser } from "./helpers/auth";

import { createTestWallet } from "./helpers/wallet";

import {
    addNFTToCart,
    openCheckout
} from "./helpers/cart";

import type { Order } from "../src/types/order.types";


// Consultar pedidos da conta autenticada
const getOrders = async (page: Page): Promise<Order[]> => {

    return page.evaluate(async () => {

        const token = localStorage.getItem("kurio_auth_token");

        const response = await fetch("/api/orders", {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });


        if (!response.ok) {

            throw new Error(
                `Falha ao consultar pedidos: ${response.status}`
            );

        }


        return response.json();

    });

};


test.beforeEach(async ({ page }) => {

    test.setTimeout(60000);

    await prepareMockEnvironment(page);

    await loginUser(page);

    await createTestWallet(page);

    await addNFTToCart(page);

    await openCheckout(page);


    await page.locator("#collectorName")
        .fill("Alex Collector");

    await page.locator("#collectorEmail")
        .fill("alex@example.com");


    await expect(

        page.getByRole("button", {
            name: "Confirmar compra",
            exact: true
        })

    ).toBeEnabled();

});


// Cliques repetidos
test("impede pedidos duplicados após cliques repetidos", async ({ page }) => {

    let orderRequests = 0;


    page.on("request", request => {

        if (
            new URL(request.url()).pathname === "/api/orders" &&
            request.method() === "POST"
        ) {

            orderRequests++;

        }

    });


    const confirmButton = page.getByRole("button", {
        name: "Confirmar compra",
        exact: true
    });


    await confirmButton.dblclick();


    await expect(page).toHaveURL(
        /\/confirmation\/[^/]+/,
        { timeout: 20000 }
    );


    const orders = await getOrders(page);


    expect(orderRequests).toBe(1);

    expect(orders).toHaveLength(1);

    expect(orders[0].status).toBe("confirmed");

    expect(orders[0].transactionId).toBeTruthy();

});


// Reutilização da chave
test("recupera o mesmo pedido ao repetir a chave de idempotência", async ({ page }) => {

    const orderResponse = page.waitForResponse(response =>

        new URL(response.url()).pathname === "/api/orders" &&
        response.request().method() === "POST"

    );


    await page.getByRole("button", {
        name: "Confirmar compra",
        exact: true
    }).click();


    const response = await orderResponse;

    expect(response.status()).toBe(201);


    const createdOrder = await response.json();

    const request = response.request();

    const payload = request.postDataJSON();

    const idempotencyKey =
        request.headers()["idempotency-key"];


    expect(idempotencyKey).toBeTruthy();


    await expect(page).toHaveURL(
        /\/confirmation\/[^/]+/,
        { timeout: 20000 }
    );


    const repeated = await page.evaluate(async (data) => {

        const token = localStorage.getItem("kurio_auth_token");

        const response = await fetch("/api/orders", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
                "Idempotency-Key": data.idempotencyKey
            },

            body: JSON.stringify(data.payload)

        });


        return {

            status: response.status,

            order: await response.json()

        };

    }, {
        payload,
        idempotencyKey
    });


    expect(repeated.status).toBe(200);

    expect(repeated.order.id).toBe(createdOrder.id);

    expect(repeated.order.status).toBe("confirmed");


    // Mesma chave com dados diferentes
    const conflictStatus = await page.evaluate(async (data) => {

        const token = localStorage.getItem("kurio_auth_token");

        const response = await fetch("/api/orders", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
                "Idempotency-Key": data.idempotencyKey
            },

            body: JSON.stringify({

                ...data.payload,

                collector: {

                    ...data.payload.collector,

                    displayName: "Outro colecionador"

                }

            })

        });


        return response.status;

    }, {
        payload,
        idempotencyKey
    });


    expect(conflictStatus).toBe(409);


    const orders = await getOrders(page);


    expect(orders).toHaveLength(1);

    expect(orders[0].id).toBe(createdOrder.id);

    expect(orders[0].transactionId)
        .toBe(repeated.order.transactionId);

});


// Timeout e recuperação
test("recupera pagamento após timeout e recarregamento", async ({ page }) => {

    const scenarioStatus = await page.evaluate(async () => {

        const response = await fetch("/api/mock/scenario", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                timeoutAfterOrder: true
            })

        });


        return response.status;

    });


    expect(scenarioStatus).toBe(200);


    const orderRequest = page.waitForRequest(request =>

        new URL(request.url()).pathname === "/api/orders" &&
        request.method() === "POST"

    );


    await page.getByRole("button", {
        name: "Confirmar compra",
        exact: true
    }).click();


    const request = await orderRequest;

    const originalKey =
        request.headers()["idempotency-key"];


    expect(originalKey).toBeTruthy();


    const recoverButton = page.getByRole("button", {
        name: "Recuperar pagamento",
        exact: true
    });


    // A API já criou o pedido, mas o cliente não recebeu a resposta
    await expect(recoverButton).toBeVisible({
        timeout: 18000
    });


    const originalOrders = await getOrders(page);


    expect(originalOrders).toHaveLength(1);

    expect(originalOrders[0].idempotencyKey).toBe(originalKey);


    const originalOrderId = originalOrders[0].id;


    // A tentativa deve sobreviver ao recarregamento
    await page.reload();

    await waitForMockEnvironment(page);


    await expect(recoverButton).toBeVisible();


    const recoveryRequest = page.waitForRequest(request =>

        new URL(request.url()).pathname === "/api/orders" &&
        request.method() === "POST"

    );


    await recoverButton.click();


    const recoveredRequest = await recoveryRequest;


    expect(
        recoveredRequest.headers()["idempotency-key"]
    ).toBe(originalKey);


    await expect(page).toHaveURL(

        new RegExp(`/confirmation/${originalOrderId}`),

        { timeout: 20000 }

    );


    const orders = await getOrders(page);


    expect(orders).toHaveLength(1);

    expect(orders[0].id).toBe(originalOrderId);

    expect(orders[0].status).toBe("confirmed");

    expect(orders[0].transactionId).toBeTruthy();


    // Carrinho não deve ser processado novamente
    await page.goto("/cart");


    await expect(

        page.getByRole("heading", {
            name: "Seu carrinho está vazio",
            exact: true
        })

    ).toBeVisible();

});