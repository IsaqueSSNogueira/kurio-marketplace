import { test, expect } from "@playwright/test";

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


test.beforeEach(async ({ page }) => {

    await prepareMockEnvironment(page);

    await loginUser(page);

    await createTestWallet(page);

    await addNFTToCart(page);

    await openCheckout(page);


    await expect(

        page.getByRole("radio", {
            name: /Carteira de teste/
        })

    ).toBeChecked();


    await page.locator("#collectorName")
        .fill("Alex Collector");

    await page.locator("#collectorEmail")
        .fill("alex@example.com");

    await page.locator("#collectorObservation")
        .fill("Compra automatizada pelo Playwright.");


    await expect(

        page.getByRole("button", {
            name: "Confirmar compra",
            exact: true
        })

    ).toBeEnabled();

});


// Compra completa
test("conclui uma compra com pagamento confirmado", async ({ page }) => {

    const confirmButton = page.getByRole("button", {
        name: "Confirmar compra",
        exact: true
    });


    const orderResponse = page.waitForResponse(response =>

        new URL(response.url()).pathname === "/api/orders" &&
        response.request().method() === "POST"

    );


    await confirmButton.click();


    const response = await orderResponse;

    expect(response.status()).toBe(201);


    const createdOrder = await response.json();

    expect(createdOrder.status).toBe("pending");


    await expect(page).toHaveURL(

        new RegExp(`/confirmation/${createdOrder.id}`),

        { timeout: 20000 }

    );


    const order = await page.evaluate(async (orderId) => {

        const token = localStorage.getItem("kurio_auth_token");

        const response = await fetch(`/api/orders/${orderId}`, {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        if (!response.ok) {

            throw new Error(
                `Falha ao consultar pedido: ${response.status}`
            );

        }

        return response.json();

    }, createdOrder.id);


    expect(order.status).toBe("confirmed");

    expect(order.transactionId).toBeTruthy();

    expect(order.items.length).toBeGreaterThan(0);

    expect(order.summary.total).toBe(createdOrder.summary.total);


    // Comprovante após recarregar
    await page.reload();

    await waitForMockEnvironment(page);


    await expect(page).toHaveURL(
        new RegExp(`/confirmation/${createdOrder.id}`)
    );


    await expect(

        page.getByText(order.transactionId, {
            exact: false
        }).filter({
            visible: true
        }).first()

    ).toBeVisible();


    // Carrinho após a compra
    await page.goto("/cart");


    await expect(

        page.getByRole("heading", {
            name: "Seu carrinho está vazio",
            exact: true
        })

    ).toBeVisible();

});


// Validação do formulário
test("impede compra com dados inválidos", async ({ page }) => {

    const emailInput = page.locator("#collectorEmail");

    const confirmButton = page.getByRole("button", {
        name: "Confirmar compra",
        exact: true
    });


    await emailInput.fill("email-invalido");


    const isValid = await emailInput.evaluate(
        (element: HTMLInputElement) => element.checkValidity()
    );


    expect(isValid).toBe(false);


    let orderRequests = 0;


    page.on("request", request => {

        if (
            new URL(request.url()).pathname === "/api/orders" &&
            request.method() === "POST"
        ) {

            orderRequests++;

        }

    });


    await confirmButton.click();


    await expect(emailInput).toBeFocused();

    await expect(page).toHaveURL(/\/checkout/);

    expect(orderRequests).toBe(0);

});


// Pagamento recusado
test("preserva o carrinho quando o pagamento é recusado", async ({ page }) => {

    const scenarioStatus = await page.evaluate(async () => {

        const response = await fetch("/api/mock/scenario", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                payment: "refused"
            })

        });

        return response.status;

    });


    expect(scenarioStatus).toBe(200);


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

    expect(createdOrder.status).toBe("pending");


    await expect.poll(async () => {

        return page.evaluate(async (orderId) => {

            const token = localStorage.getItem("kurio_auth_token");

            const response = await fetch(`/api/orders/${orderId}`, {

                headers: {
                    Authorization: `Bearer ${token}`
                }

            });


            if (!response.ok) return null;


            const order = await response.json();

            return order.status;

        }, createdOrder.id);

    }, {

        timeout: 15000

    }).toBe("refused");


    await expect(page).toHaveURL(/\/checkout/);


    await page.goto("/cart");


    const item = page.getByRole("region", {
        name: "Produtos do carrinho"
    }).getByRole("article").filter({
        hasText: "Emerald Ape"
    });


    await expect(item).toBeVisible();


    await expect(

        item.locator('[aria-live="polite"]')

    ).toHaveText("1");

});