import { expect, type Page } from "@playwright/test";

export const createTestWallet = async (page: Page) => {

    const result = await page.evaluate(async () => {

        const token = localStorage.getItem("kurio_auth_token");

        const response = await fetch("/api/wallets", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify({
                name: "Carteira de teste",
                address: "0x1234567890123456789012345678901234567890",
                network: "ethereum",
                provider: "metamask",
                ens: "",
                isPrimary: true
            })

        });

        return {
            status: response.status,
            data: await response.json()
        };

    });

    expect(result.status, JSON.stringify(result.data)).toBe(201);

    return result.data;

};