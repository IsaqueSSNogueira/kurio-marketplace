import { expect, type Page } from "@playwright/test";


export const getCartItems = (page: Page) => {

    return page.getByRole("region", {
        name: "Produtos do carrinho",
        exact: true
    }).getByRole("article");

};


export const getCartItem = (
    page: Page,
    name = "Emerald Ape"
) => {

    return getCartItems(page).filter({
        hasText: name
    });

};


export const addNFTToCart = async (
    page: Page,
    nftId = "nft-001"
) => {

    await page.goto(`/nft/${nftId}`);

    const buyButton = page.getByRole("button", {
        name: "COMPRAR",
        exact: true
    });


    await expect(buyButton).toBeEnabled();

    await buyButton.click();


    await expect(

        page.getByText(
            "NFT adicionado ao carrinho com sucesso!",
            { exact: true }
        )

    ).toBeVisible();

};


export const openCart = async (page: Page) => {

    await page.goto("/cart");


    await expect(

        page.getByRole("button", {
            name: "Conectar e finalizar",
            exact: true
        })

    ).toBeVisible();

};


export const openCheckout = async (page: Page) => {

    await openCart(page);


    const checkoutButton = page.getByRole("button", {
        name: "Conectar e finalizar",
        exact: true
    });


    await expect(checkoutButton).toBeEnabled();

    await checkoutButton.click();


    await expect(page).toHaveURL(/\/checkout/);


    await expect(

        page.getByRole("heading", {
            name: "Seus NFTs",
            exact: true
        })

    ).toBeVisible();

};