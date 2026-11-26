import {
    http,
    HttpResponse,
    delay
} from "msw";

import {
    getWallets,
    createWallet,
    updateWallet
} from "@/mocks/db/wallets";

import {
    getAuthenticatedUserId,
    unauthorized
} from "@/mocks/utils/auth.utils";

import type {
    CreateWalletRequest,
    Wallet
} from "@/types/wallet.types";


const networks = [
    "ethereum",
    "polygon",
    "solana"
];

const providers = [
    "walletconnect",
    "metamask",
    "coinbase"
];


// Validar os dados enviados
const validateWallet = (
    body: unknown
): body is CreateWalletRequest => {

    if (!body || typeof body !== "object") {
        return false;
    }

    const wallet = body as CreateWalletRequest;


    if (
        typeof wallet.name !== "string" ||
        wallet.name.trim().length < 2 ||
        wallet.name.trim().length > 40 ||
        typeof wallet.address !== "string" ||
        typeof wallet.ens !== "string" ||
        typeof wallet.isPrimary !== "boolean" ||
        !networks.includes(wallet.network) ||
        !providers.includes(wallet.provider)
    ) {
        return false;
    }


    const address = wallet.address.trim();

    const isValidAddress =
        wallet.network === "solana"
            ? /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address)
            : /^0x[a-fA-F0-9]{40}$/.test(address);


    const ens = wallet.ens.trim();

    const isValidENS =
        ens === "" ||
        (
            wallet.network !== "solana" &&
            ens.length <= 100 &&
            /^[a-zA-Z0-9-]+\.eth$/.test(ens)
        );


    return isValidAddress && isValidENS;

};


// Normalizar os dados
const normalizeWallet = (
    wallet: CreateWalletRequest
): CreateWalletRequest => ({

    name: wallet.name.trim(),

    address: wallet.address.trim(),

    network: wallet.network,

    provider: wallet.provider,

    ens: wallet.ens.trim().toLowerCase(),

    isPrimary: wallet.isPrimary

});


// Verificar endereço duplicado
const isDuplicateWallet = (
    wallets: Wallet[],
    data: CreateWalletRequest,
    ignoredId?: string
) => {

    return wallets.some(wallet => {

        if (
            wallet.id === ignoredId ||
            wallet.network !== data.network
        ) {
            return false;
        }


        if (data.network === "solana") {

            return wallet.address === data.address;

        }


        return (
            wallet.address.toLowerCase() ===
            data.address.toLowerCase()
        );

    });

};


export const walletHandlers = [

    // Consultar carteiras
    http.get("/api/wallets", async ({ request }) => {

        await delay(300);

        const userId = getAuthenticatedUserId(request);

        if (!userId) return unauthorized();

        return HttpResponse.json(
            getWallets(userId)
        );

    }),


    // Cadastrar carteira
    http.post("/api/wallets", async ({ request }) => {

        await delay(400);

        const body = await request.json().catch(
            () => null
        );

        const userId = getAuthenticatedUserId(request);

        if (!userId) return unauthorized();


        if (!validateWallet(body)) {

            return HttpResponse.json(
                { message: "Dados da carteira inválidos." },
                { status: 400 }
            );

        }


        const data = normalizeWallet(body);

        const wallets = getWallets(userId);


        if (isDuplicateWallet(wallets, data)) {

            return HttpResponse.json(
                { message: "Esta carteira já está cadastrada." },
                { status: 409 }
            );

        }


        const wallet = createWallet(userId, data);


        return HttpResponse.json(
            wallet,
            { status: 201 }
        );

    }),


    // Atualizar carteira
    http.patch(
        "/api/wallets/:id",
        async ({ request, params }) => {

            await delay(400);

            const body = await request.json().catch(
                () => null
            );

            const userId = getAuthenticatedUserId(request);

            if (!userId) return unauthorized();

            const walletId = String(params.id);

            const wallets = getWallets(userId);


            const existingWallet = wallets.find(
                wallet => wallet.id === walletId
            );


            if (!existingWallet) {

                return HttpResponse.json(
                    { message: "Carteira não encontrada." },
                    { status: 404 }
                );

            }


            if (!validateWallet(body)) {

                return HttpResponse.json(
                    { message: "Dados da carteira inválidos." },
                    { status: 400 }
                );

            }


            const data = normalizeWallet(body);


            if (
                isDuplicateWallet(
                    wallets,
                    data,
                    walletId
                )
            ) {

                return HttpResponse.json(
                    { message: "Esta carteira já está cadastrada." },
                    { status: 409 }
                );

            }


            const wallet = updateWallet(
                userId,
                walletId,
                data
            );


            return HttpResponse.json(wallet);

        }
    )

];