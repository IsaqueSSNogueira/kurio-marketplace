import { test, expect } from "@playwright/test";

import {
    prepareMockEnvironment
} from "./helpers/mocks";


test.beforeEach(async ({ page }) => {

    await prepareMockEnvironment(page);

});


test("carrega o catálogo de NFTs", async ({ page }) => {

    const response = await page.evaluate(async () => {

        const response = await fetch("/api/nfts");

        return response.json();

    });


    expect(response.items.length).toBeGreaterThan(0);


    await expect(

        page.getByRole("link").filter({
            hasText: "Emerald Ape"
        }).first()

    ).toBeVisible();

});


test("permite acessar diretamente um NFT", async ({ page }) => {

    await page.goto("/nft/nft-001");


    await expect(

        page.getByRole("heading", {
            name: /Emerald Ape/i
        }).first()

    ).toBeVisible();

});


test("retorna erro para NFT inexistente", async ({ page }) => {

    const responsePromise = page.waitForResponse(

        response =>

            response.url().includes(
                "/api/nfts/nft-inexistente"
            )

    );


    await page.goto("/nft/nft-inexistente");


    const response = await responsePromise;

    expect(response.status()).toBe(404);

});