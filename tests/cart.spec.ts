import { test, expect } from "@playwright/test";

import {
    prepareMockEnvironment,
    waitForMockEnvironment
} from "./helpers/mocks";

import {
    addNFTToCart,
    openCart,
    getCartItem
} from "./helpers/cart";

import {
    loginUser,
    logoutUser
} from "./helpers/auth";


test.beforeEach(async ({ page }) => {

    await prepareMockEnvironment(page);

});


// Adição de NFT
test("adiciona um NFT ao carrinho", async ({ page }) => {

    await addNFTToCart(page);

    await openCart(page);


    const item = getCartItem(page);


    await expect(item).toHaveCount(1);

    await expect(item).toBeVisible();


    await expect(

        item.locator('[aria-live="polite"]')

    ).toHaveText("1");

});


// Alteração de quantidade
test("altera a quantidade de um NFT", async ({ page }) => {

    await addNFTToCart(page);

    await openCart(page);


    const item = getCartItem(page);

    const quantity = item.locator('[aria-live="polite"]');


    await item.getByRole("button", {
        name: /Aumentar quantidade/
    }).click();


    await expect(quantity).toHaveText("2");


    await item.getByRole("button", {
        name: /Diminuir quantidade/
    }).click();


    await expect(quantity).toHaveText("1");

});


// Remoção
test("remove um NFT do carrinho", async ({ page }) => {

    await addNFTToCart(page);

    await openCart(page);


    const item = getCartItem(page);


    await item.getByRole("button", {
        name: /Remover .* do carrinho/
    }).click();


    await expect(

        page.getByRole("heading", {
            name: "Seu carrinho está vazio",
            exact: true
        })

    ).toBeVisible();


    await expect(item).toHaveCount(0);


    await expect(

        page.getByRole("button", {
            name: "Conectar e finalizar",
            exact: true
        })

    ).toHaveCount(0);

});


// Cupom válido
test("aplica e remove um cupom válido", async ({ page }) => {

    await addNFTToCart(page);

    await openCart(page);


    const summary = page.getByRole("complementary").filter({

        has: page.getByRole("button", {
            name: "Conectar e finalizar",
            exact: true
        })

    });


    const total = summary.locator("dl > div").filter({

        has: page.getByText("Total", {
            exact: true
        })

    }).locator("dd");


    const originalTotal = await total.innerText();


    await summary.getByLabel("Código promocional")
        .fill("KURIO10");


    await summary.getByRole("button", {
        name: "Aplicar",
        exact: true
    }).click();


    await expect(

        summary.getByText("Cupom aplicado: KURIO10")

    ).toBeVisible();


    await expect(total).not.toHaveText(originalTotal);


    await summary.getByRole("button", {
        name: "Remover",
        exact: true
    }).click();


    await expect(

        summary.getByText("Cupom aplicado: KURIO10")

    ).toHaveCount(0);


    await expect(total).toHaveText(originalTotal);

});


// Cupom inválido
test("rejeita um cupom inválido", async ({ page }) => {

    await addNFTToCart(page);

    await openCart(page);


    await page.getByLabel("Código promocional")
        .fill("INVALIDO123");


    await page.getByRole("button", {
        name: "Aplicar",
        exact: true
    }).click();


    await expect(

        page.getByRole("alert").filter({
            hasText: /cupom/i
        })

    ).toBeVisible();


    await expect(

        page.getByText("Cupom aplicado: INVALIDO123")

    ).toHaveCount(0);

});


// Persistência
test("mantém o carrinho após recarregar", async ({ page }) => {

    await addNFTToCart(page);

    await openCart(page);


    await page.reload();

    await waitForMockEnvironment(page);


    const item = getCartItem(page);


    await expect(item).toBeVisible();


    await expect(

        item.locator('[aria-live="polite"]')

    ).toHaveText("1");

});


// Carrinho visitante
test("transfere o carrinho visitante após login", async ({ page }) => {

    await addNFTToCart(page);


    await page.goto("/");

    await loginUser(page);


    await openCart(page);


    const item = getCartItem(page);


    await expect(item).toHaveCount(1);

    await expect(item).toBeVisible();


    await expect(

        item.locator('[aria-live="polite"]')

    ).toHaveText("1");

});


// Isolamento entre usuários
test("isola o carrinho entre contas diferentes", async ({ page }) => {

    await loginUser(page, "alex@example.com");

    await addNFTToCart(page);

    await openCart(page);


    await expect(getCartItem(page)).toBeVisible();


    // Encerra a sessão de Alex
    await page.goto("/");

    await logoutUser(page);


    // Valida o carrinho de Morgan
    await loginUser(page, "morgan@example.com");

    await page.goto("/cart");


    await expect(

        page.getByRole("heading", {
            name: "Seu carrinho está vazio",
            exact: true
        })

    ).toBeVisible();


    await expect(getCartItem(page)).toHaveCount(0);


    // Retorna à conta original
    await page.goto("/");

    await logoutUser(page);

    await loginUser(page, "alex@example.com");


    await openCart(page);


    const item = getCartItem(page);


    await expect(item).toHaveCount(1);

    await expect(item).toBeVisible();


    await expect(

        item.locator('[aria-live="polite"]')

    ).toHaveText("1");

});