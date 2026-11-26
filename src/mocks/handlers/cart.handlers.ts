import { http, HttpResponse, delay } from "msw";

import {
    getCart,
    saveCart
} from "@/mocks/db/cart";

import { getSession } from "@/mocks/db/sessions";
import { getNFTById } from "@/mocks/db/nfts";
import { buildCartResponse } from "@/mocks/utils/cart.utils";

import type {
    AddCartItemRequest,
    UpdateCartItemRequest,
    ApplyCouponRequest
} from "@/types/cart.types";


// Identifica o proprietário do carrinho
const getOwnerId = (request: Request): string | null => {

    const authorization = request.headers.get("Authorization");

    if (!authorization) {
        return "guest";
    }

    const token = authorization.match(/^Bearer (\S+)$/i)?.[1];

    if (!token) return null;

    const session = getSession(token);

    return session?.userId ?? null;

};


// Resposta para sessão inválida
const unauthorized = () => {

    return HttpResponse.json(
        { message: "Sessão inválida ou expirada." },
        { status: 401 }
    );

};


// Validação de quantidade
const validateQuantity = (quantity: unknown) => {

    return (
        typeof quantity === "number" &&
        Number.isSafeInteger(quantity) &&
        quantity > 0
    );

};


// Validação de disponibilidade
const validateAvailability = (
    nftId: string,
    editionId: string,
    quantity: number
) => {

    const nft = getNFTById(nftId);

    const edition = nft?.editions.find(
        edition => edition.id === editionId
    );

    if (!nft || !edition) {

        return HttpResponse.json(
            { message: "NFT ou edição não encontrada." },
            { status: 404 }
        );

    }

    if (quantity > edition.availableQuantity) {

        return HttpResponse.json(
            {
                message: "Quantidade superior ao estoque disponível.",
                availableQuantity: edition.availableQuantity
            },
            { status: 409 }
        );

    }

    return null;

};


export const cartHandlers = [

    // CONSULTAR CARRINHO

    http.get("/api/cart", async ({ request }) => {

        await delay(300);

        const ownerId = getOwnerId(request);

        if (!ownerId) return unauthorized();

        const cart = getCart(ownerId);

        return HttpResponse.json(
            buildCartResponse(cart)
        );

    }),


    // ADICIONAR NFT

    http.post("/api/cart/items", async ({ request }) => {

        await delay(400);

        const ownerId = getOwnerId(request);

        if (!ownerId) return unauthorized();

        const body = (await request.json().catch(() => null)) as AddCartItemRequest | null;

        if (
            !body ||
            typeof body.nftId !== "string" ||
            typeof body.editionId !== "string" ||
            !validateQuantity(body.quantity)
        ) {

            return HttpResponse.json(
                { message: "Dados do item inválidos." },
                { status: 400 }
            );

        }

        const { nftId, editionId, quantity } = body;

        const cart = getCart(ownerId);

        const existingItem = cart.items.find(
            item =>
                item.nftId === nftId &&
                item.editionId === editionId
        );

        const newQuantity =
            (existingItem?.quantity ?? 0) + quantity;

        const availabilityError = validateAvailability(
            nftId,
            editionId,
            newQuantity
        );

        if (availabilityError) return availabilityError;

        if (existingItem) {

            existingItem.quantity = newQuantity;

        } else {

            cart.items.push({
                nftId,
                editionId,
                quantity
            });

        }

        saveCart(ownerId, cart);

        return HttpResponse.json(
            buildCartResponse(cart),
            { status: 201 }
        );

    }),


    // ALTERAR QUANTIDADE

    http.patch(
        "/api/cart/items/:nftId/:editionId",
        async ({ request, params }) => {

            await delay(350);

            const ownerId = getOwnerId(request);

            if (!ownerId) return unauthorized();

            const body = (await request.json().catch(() => null)) as UpdateCartItemRequest | null;

            if (!body || !validateQuantity(body.quantity)) {

                return HttpResponse.json(
                    { message: "Quantidade inválida." },
                    { status: 400 }
                );

            }

            const quantity = body.quantity;

            const nftId = String(params.nftId);
            const editionId = String(params.editionId);

            const cart = getCart(ownerId);

            const item = cart.items.find(
                item =>
                    item.nftId === nftId &&
                    item.editionId === editionId
            );

            if (!item) {

                return HttpResponse.json(
                    { message: "Item não encontrado no carrinho." },
                    { status: 404 }
                );

            }

            const availabilityError = validateAvailability(
                nftId,
                editionId,
                quantity
            );

            if (availabilityError) return availabilityError;

            item.quantity = quantity;

            saveCart(ownerId, cart);

            return HttpResponse.json(
                buildCartResponse(cart)
            );

        }
    ),


    // REMOVER NFT

    http.delete(
        "/api/cart/items/:nftId/:editionId",
        async ({ request, params }) => {

            await delay(300);

            const ownerId = getOwnerId(request);

            if (!ownerId) return unauthorized();

            const nftId = String(params.nftId);
            const editionId = String(params.editionId);

            const cart = getCart(ownerId);

            cart.items = cart.items.filter(
                item => !(
                    item.nftId === nftId &&
                    item.editionId === editionId
                )
            );

            if (cart.items.length === 0) {
                cart.coupon = null;
            }

            saveCart(ownerId, cart);

            return HttpResponse.json(
                buildCartResponse(cart)
            );

        }
    ),


    // APLICAR CUPOM

    http.post("/api/cart/coupon", async ({ request }) => {

        await delay(400);

        const ownerId = getOwnerId(request);

        if (!ownerId) return unauthorized();

        const body = (await request.json().catch(() => null)) as ApplyCouponRequest | null;

        if (!body || typeof body.code !== "string") {

            return HttpResponse.json(
                { message: "Informe um cupom válido." },
                { status: 400 }
            );

        }

        const code = body.code.trim().toUpperCase();

        const cart = getCart(ownerId);

        if (cart.items.length === 0) {

            return HttpResponse.json(
                { message: "Seu carrinho está vazio." },
                { status: 400 }
            );

        }

        if (code === "EXPIRED10") {

            return HttpResponse.json(
                { message: "Este cupom está expirado." },
                { status: 422 }
            );

        }

        if (code !== "KURIO10") {

            return HttpResponse.json(
                { message: "Cupom inválido." },
                { status: 422 }
            );

        }

        cart.coupon = code;

        saveCart(ownerId, cart);

        return HttpResponse.json(
            buildCartResponse(cart)
        );

    }),


    // REMOVER CUPOM

    http.delete("/api/cart/coupon", async ({ request }) => {

        await delay(300);

        const ownerId = getOwnerId(request);

        if (!ownerId) return unauthorized();

        const cart = getCart(ownerId);

        cart.coupon = null;

        saveCart(ownerId, cart);

        return HttpResponse.json(
            buildCartResponse(cart)
        );

    }),


    // REVALIDAR CARRINHO

    http.post("/api/cart/quote", async ({ request }) => {

        await delay(500);

        const ownerId = getOwnerId(request);

        if (!ownerId) return unauthorized();

        const cart = getCart(ownerId);

        const response = buildCartResponse(cart);

        if (response.items.length === 0) {

            return HttpResponse.json(
                { message: "Seu carrinho está vazio." },
                { status: 400 }
            );

        }

        if (response.items.some(item => !item.isAvailable)) {

            return HttpResponse.json(
                {
                    message: "Existem itens indisponíveis no carrinho.",
                    cart: response
                },
                { status: 409 }
            );

        }

        if (cart.coupon && cart.coupon !== "KURIO10") {

            return HttpResponse.json(
                { message: "O cupom não é mais válido." },
                { status: 422 }
            );

        }

        return HttpResponse.json(response);

    })

];