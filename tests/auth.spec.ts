import { test, expect } from "@playwright/test";

import {
    prepareMockEnvironment,
    waitForMockEnvironment
} from "./helpers/mocks";

import {
    getLoginButton,
    loginUser,
    logoutUser
} from "./helpers/auth";


test.beforeEach(async ({ page }) => {

    await prepareMockEnvironment(page);

});


// Login válido
test("permite entrar e sair da conta", async ({ page }) => {

    await loginUser(page);

    await logoutUser(page);

});


// Credenciais inválidas
test("rejeita credenciais inválidas", async ({ page }) => {

    await getLoginButton(page).click();

    const dialog = page.getByRole("dialog");

    await dialog.getByLabel("E-mail", {
        exact: true
    }).fill("alex@example.com");

    await dialog.getByLabel("Senha", {
        exact: true
    }).fill("SenhaIncorreta123");

    await dialog.locator('button[type="submit"]').click();

    await expect(
        dialog.getByRole("alert")
    ).toBeVisible();

    await expect(dialog).toBeVisible();

});


// Persistência da sessão
test("mantém a sessão após recarregar", async ({ page }) => {

    await loginUser(page);

    await page.reload();

    await waitForMockEnvironment(page);

    await expect(
        page.getByRole("button", {
            name: "Sair da conta",
            exact: true
        })
    ).toBeVisible();

});


// Criar conta
test("permite cadastrar uma nova conta", async ({ page }) => {

    await getLoginButton(page).click();

    const dialog = page.getByRole("dialog");

    await expect(dialog).toBeVisible();

    await dialog.getByRole("button", {
        name: "Criar conta",
        exact: true
    }).click();

    await dialog.getByLabel("Nome de usuário")
        .fill("CollectorTest");

    await dialog.getByLabel("E-mail", {
        exact: true
    }).fill("collector@example.com");

    await dialog.getByLabel("Senha (mínimo de 8 caracteres)")
        .fill("Teste123!");

    await dialog.getByLabel("Confirmar senha")
        .fill("Teste123!");

    await dialog.locator('button[type="submit"]').click();

    // Cadastro concluído retorna ao formulário de login
    await expect(
        dialog.getByLabel("Senha", {
            exact: true
        })
    ).toBeVisible();

    await dialog.getByLabel("E-mail", {
        exact: true
    }).fill("collector@example.com");

    await dialog.getByLabel("Senha", {
        exact: true
    }).fill("Teste123!");

    await dialog.locator('button[type="submit"]').click();

    await expect(dialog).toBeHidden();

    await expect(
        page.getByRole("button", {
            name: "Sair da conta",
            exact: true
        })
    ).toBeVisible();

});


// Expiração da sessão
test("encerra uma sessão expirada", async ({ page }) => {

    await loginUser(page);

    const status = await page.evaluate(async () => {

        const response = await fetch(
            "/api/mock/session/expire",
            { method: "POST" }
        );

        return response.status;

    });

    expect(status).toBe(200);

    await page.reload();

    await waitForMockEnvironment(page);

    await expect(
        getLoginButton(page)
    ).toBeVisible();

});


// Alternar entre contas
test("permite alternar entre usuários", async ({ page }) => {

    await loginUser(page, "alex@example.com");

    const firstUser = await page.evaluate(async () => {

        const token = localStorage.getItem("kurio_auth_token");

        const response = await fetch("/api/auth/session", {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        return response.json();

    });

    await logoutUser(page);

    await loginUser(page, "morgan@example.com");

    const secondUser = await page.evaluate(async () => {

        const token = localStorage.getItem("kurio_auth_token");

        const response = await fetch("/api/auth/session", {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        return response.json();

    });

    expect(firstUser.user.email).toBe("alex@example.com");

    expect(secondUser.user.email).toBe("morgan@example.com");

    expect(firstUser.user.id).not.toBe(secondUser.user.id);

});