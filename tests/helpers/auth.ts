import { expect, type Page } from "@playwright/test";

export const getLoginButton = (page: Page) => {

    return page.getByRole("button", {
        name: "Entrar",
        exact: true
    });

};

export const loginUser = async (
    page: Page,
    email = "alex@example.com",
    password = "Teste123!"
) => {

    await getLoginButton(page).click();

    const dialog = page.getByRole("dialog");

    await expect(dialog).toBeVisible();

    await dialog.getByLabel("E-mail", {
        exact: true
    }).fill(email);

    await dialog.getByLabel("Senha", {
        exact: true
    }).fill(password);

    await dialog.locator('button[type="submit"]').click();

    await expect(dialog).toBeHidden();

    await expect(
        page.getByRole("button", {
            name: "Sair da conta",
            exact: true
        })
    ).toBeVisible();

};

export const logoutUser = async (page: Page) => {

    await page.getByRole("button", {
        name: "Sair da conta",
        exact: true
    }).click();

    await expect(
        getLoginButton(page)
    ).toBeVisible();

};