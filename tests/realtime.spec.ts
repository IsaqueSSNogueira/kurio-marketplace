import { test, expect, type Page } from "@playwright/test";

import { prepareMockEnvironment } from "./helpers/mocks";

import { loginUser } from "./helpers/auth";

import { createTestWallet } from "./helpers/wallet";

import {
    addNFTToCart,
    openCart,
    openCheckout,
    getCartItem
} from "./helpers/cart";


const updateNFTPrice = async (
    page: Page,
    price = "7.25"
) => {

    const result = await page.evaluate(async (newPrice) => {

        const nftResponse = await fetch("/api/nfts/nft-001");


        if (!nftResponse.ok) {

            throw new Error(
                `Falha ao consultar NFT: ${nftResponse.status}`
            );

        }


        const nft = await nftResponse.json();


        const response = await fetch("/api/mock/nft/update", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                nftId: nft.id,

                editionId: nft.editions[0].id,

                price: newPrice

            })

        });


        return {
            status: response.status,
            data: await response.json()
        };

    }, price);


    expect(result.status).toBe(200);

    expect(result.data.editions[0].price).toBe(price);

};


test.beforeEach(async ({ page }) => {

    await prepareMockEnvironment(page);

});


// Atualização do detalhe
test("atualiza o preço do NFT sem recarregar", async ({ page }) => {

    await page.goto("/nft/nft-001");


    await expect(

        page.getByRole("heading", {
            name: /Emerald Ape/,
            level: 1
        })

    ).toBeVisible();


    await expect(

        page.getByText("1.19 ETH", {
            exact: true
        }).filter({
            visible: true
        }).first()

    ).toBeVisible();


    await updateNFTPrice(page);


    await expect(

        page.getByText("7.25 ETH", {
            exact: true
        }).filter({
            visible: true
        }).first()

    ).toBeVisible({
        timeout: 15000
    });

});


// Atualização do carrinho
test("atualiza o carrinho após mudança de preço", async ({ page }) => {

    await addNFTToCart(page);

    await openCart(page);


    const item = getCartItem(page);


    await expect(item).toBeVisible();


    await expect(

        item.getByText("1.19 ETH", {
            exact: true
        }).filter({
            visible: true
        }).first()

    ).toBeVisible();


    await updateNFTPrice(page);


    await expect(

        item.getByText("7.25 ETH", {
            exact: true
        }).filter({
            visible: true
        }).first()

    ).toBeVisible({
        timeout: 15000
    });


    await expect(

        page.getByRole("status").filter({

            hasText: "O preço ou estoque de alguns NFTs foi atualizado. Revise seu carrinho antes de continuar."

        })

    ).toBeVisible();


    // Dispensa o aviso de atualização
    await page.getByRole("button", {
        name: "Entendi",
        exact: true
    }).click();


    await expect(

        page.getByText(
            "O preço ou estoque de alguns NFTs foi atualizado. Revise seu carrinho antes de continuar."
        )

    ).toHaveCount(0);

});


// Proteção e recuperação da cotação
test("bloqueia compra quando o preço da cotação muda", async ({ page }) => {

    await loginUser(page);

    await createTestWallet(page);

    await addNFTToCart(page);

    await openCheckout(page);


    await expect(

        page.getByRole("radio", {
            name: /Carteira de teste/
        })

    ).toBeChecked();


    const confirmButton = page.getByRole("button", {
        name: "Confirmar compra",
        exact: true
    });


    await expect(confirmButton).toBeEnabled();


    // Altera o preço pela API simulada
    await updateNFTPrice(page);


    const staleQuoteAlert = page.getByRole("alert").filter({
        hasText: "Sua cotação foi alterada"
    });


    await expect(staleQuoteAlert).toBeVisible({
        timeout: 15000
    });


    await expect(confirmButton).toBeDisabled();


    // Atualiza a cotação
    await staleQuoteAlert.getByRole("button", {
        name: "Atualizar cotação",
        exact: true
    }).click();


    await expect(staleQuoteAlert).toHaveCount(0);


    const summary = page.getByRole("region", {
        name: "Seus NFTs",
        exact: true
    });


    await expect(

        summary.getByText("7.25 ETH", {
            exact: true
        }).first()

    ).toBeVisible();


    // Compra liberada somente após atualizar
    await expect(confirmButton).toBeEnabled();

});