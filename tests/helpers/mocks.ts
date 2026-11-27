import { expect, type Page } from "@playwright/test";


// Aguardar inicialização do MSW
export const waitForMockEnvironment = async (
    page: Page
) => {

    await expect.poll(async () => {

        return page.evaluate(async () => {

            try {

                const response = await fetch("/api/health");

                if (!response.ok) return false;

                const data = await response.json();

                return data.status === "ok";

            } catch {

                return false;

            }

        });

    }, {

        timeout: 15000,

        message: "Aguardando inicialização do MSW"

    }).toBe(true);

};


// Preparar ambiente isolado
export const prepareMockEnvironment = async (
    page: Page
) => {

    await page.goto("/");

    await waitForMockEnvironment(page);


    // Restaurar fixtures e configurações
    const status = await page.evaluate(async () => {

        const response = await fetch("/api/mock/reset", {

            method: "POST"

        });

        return response.status;

    });


    expect(status).toBe(200);


    await page.reload();


    // Aguardar novamente após recarregar
    await waitForMockEnvironment(page);

};