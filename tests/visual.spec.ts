import { test, expect, type Page } from "@playwright/test";

import {
    prepareMockEnvironment
} from "./helpers/mocks";

import { loginUser } from "./helpers/auth";

import { createTestWallet } from "./helpers/wallet";

import {
    addNFTToCart,
    openCart,
    openCheckout
} from "./helpers/cart";


// Aguardar recursos visuais
const waitForVisualResources = async (page: Page) => {

    await page.evaluate(async () => {

        await document.fonts.ready;

        const images = Array.from(document.images);

        images.forEach(image => {
            image.loading = "eager";
        });

        await Promise.all(
            images.map(image =>
                image.decode().catch(() => undefined)
            )
        );

    });

};


// Comparar aparência da página
const capturePage = async (
    page: Page,
    name: string
) => {

    await waitForVisualResources(page);

    await expect(page).toHaveScreenshot(name, {

        fullPage: true,

        animations: "disabled",

        caret: "hide",

        maxDiffPixelRatio: 0.005,

        timeout: 15000

    });

};


test.beforeEach(async ({ page }) => {

    await prepareMockEnvironment(page);

});


// Home
test("regressão visual da página inicial", async ({ page }) => {

    await page.goto("/");


    await expect(

        page.getByRole("link")
            .filter({ hasText: "Emerald Ape" })
            .first()

    ).toBeVisible();


    await capturePage(page, "home.png");

});


// Detalhes do NFT
test("regressão visual dos detalhes do NFT", async ({ page }) => {

    await page.goto("/nft/nft-001");


    await expect(

        page.getByRole("heading", {
            name: /Emerald Ape/,
            level: 1
        })

    ).toBeVisible();


    await expect(

        page.getByRole("button", {
            name: "COMPRAR",
            exact: true
        })

    ).toBeEnabled();


    await capturePage(page, "nft-details.png");

});


// Carrinho
test("regressão visual do carrinho", async ({ page }) => {

    await addNFTToCart(page);

    await openCart(page);


    await expect(

        page.getByRole("region", {
            name: "Produtos do carrinho",
            exact: true
        }).getByRole("article")

    ).toHaveCount(1);


    await capturePage(page, "cart.png");

});


// Pagamento
test("regressão visual do checkout", async ({ page }) => {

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


    await capturePage(page, "checkout.png");

});