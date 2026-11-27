import { http, HttpResponse, delay } from "msw";

import { getCart } from "@/mocks/db/cart";
import { getWallets } from "@/mocks/db/wallets";

import {
    getUserOrders,
    getOrderById,
    getOrderByIdempotencyKey,
    getQuoteById,
    saveOrder
} from "@/mocks/db/orders";

import {
    getAuthenticatedUserId,
    unauthorized
} from "@/mocks/utils/auth.utils";

import {
    buildCartResponse
} from "@/mocks/utils/cart.utils";

import {
    createCheckoutQuote,
    validateCheckoutCart,
    isQuoteExpired,
    hasQuoteChanged,
    createRequestFingerprint
} from "@/mocks/utils/order.utils";

import {
    processOrder
} from "@/mocks/utils/payment.utils";

import {
    scheduleOrderProcessing
} from "@/mocks/utils/paymentScheduler";

import {
    consumeOrderTimeout
} from "@/mocks/scenarios/scenarioState";

import type {
    Order,
    CreateOrderRequest
} from "@/types/order.types";


// Resposta de erro
const errorResponse = (
    message: string,
    status: number
) => {

    return HttpResponse.json(
        { message },
        { status }
    );

};


// Processar ou recuperar pedido pendente
const resolveOrder = (order: Order): Order => {

    const current = processOrder(order);

    if (current.status === "pending") {

        scheduleOrderProcessing(current);

    }

    return current;

};


// Validar dados do pedido
const validateOrderRequest = (
    body: unknown
): body is CreateOrderRequest => {

    if (!body || typeof body !== "object") {

        return false;

    }

    const data = body as CreateOrderRequest;

    if (
        typeof data.quoteId !== "string" ||
        !data.quoteId.trim() ||
        typeof data.walletId !== "string" ||
        !data.walletId.trim() ||
        !data.collector ||
        typeof data.collector.displayName !== "string" ||
        typeof data.collector.email !== "string" ||
        typeof data.collector.observation !== "string"
    ) {

        return false;

    }

    return (

        data.collector.displayName.trim().length >= 2 &&

        data.collector.displayName.trim().length <= 60 &&

        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            data.collector.email.trim()
        ) &&

        data.collector.observation.length <= 500

    );

};


export const orderHandlers = [

    // Gerar cotação
    http.post(
        "/api/orders/quote",
        async ({ request }) => {

            await delay(400);

            const userId = getAuthenticatedUserId(request);

            if (!userId) return unauthorized();


            const cart = buildCartResponse(
                getCart(userId)
            );

            const error = validateCheckoutCart(cart);

            if (error) {

                return errorResponse(error, 409);

            }


            const quote = createCheckoutQuote(userId);

            return HttpResponse.json(
                quote,
                { status: 201 }
            );

        }
    ),


    // Criar pedido
    http.post(
        "/api/orders",
        async ({ request }) => {

            await delay(500);


            const body = await request.json().catch(
                () => null
            );


            const userId = getAuthenticatedUserId(request);

            if (!userId) return unauthorized();


            const idempotencyKey = request.headers.get(
                "Idempotency-Key"
            );


            if (
                !idempotencyKey ||
                !idempotencyKey.trim() ||
                idempotencyKey.length > 128
            ) {

                return errorResponse(
                    "Identificador da tentativa inválido.",
                    400
                );

            }


            if (!validateOrderRequest(body)) {

                return errorResponse(
                    "Dados do pedido inválidos.",
                    400
                );

            }


            const fingerprint =
                createRequestFingerprint(body);


            // Recuperar tentativa já existente
            const existingOrder =
                getOrderByIdempotencyKey(
                    userId,
                    idempotencyKey
                );


            if (existingOrder) {

                if (
                    existingOrder.requestFingerprint !==
                    fingerprint
                ) {

                    return errorResponse(
                        "Esta tentativa já possui dados diferentes.",
                        409
                    );

                }


                return HttpResponse.json(
                    resolveOrder(existingOrder)
                );

            }


            // Recuperar pedidos pendentes
            getUserOrders(userId)

                .filter(order => order.status === "pending")

                .forEach(resolveOrder);


            // Não permitir compras simultâneas
            const pendingOrder = getUserOrders(userId).find(
                order => order.status === "pending"
            );


            if (pendingOrder) {

                return HttpResponse.json(
                    {
                        message: "Já existe um pedido em processamento.",
                        orderId: pendingOrder.id
                    },
                    { status: 409 }
                );

            }


            // Consultar cotação
            const quote = getQuoteById(
                userId,
                body.quoteId
            );


            if (!quote || isQuoteExpired(quote)) {

                return errorResponse(
                    "A cotação expirou ou não existe.",
                    409
                );

            }


            // Revalidar carrinho
            const cart = buildCartResponse(
                getCart(userId)
            );


            const cartError = validateCheckoutCart(cart);


            if (cartError) {

                return errorResponse(
                    cartError,
                    409
                );

            }


            if (hasQuoteChanged(quote, cart)) {

                return HttpResponse.json(
                    {
                        message: "Os valores ou itens foram alterados. Revise sua compra.",
                        cart
                    },
                    { status: 409 }
                );

            }


            // Validar carteira
            const wallet = getWallets(userId).find(
                wallet => wallet.id === body.walletId
            );


            if (!wallet) {

                return errorResponse(
                    "Carteira não encontrada.",
                    404
                );

            }


            // Validar rede dos NFTs
            const incompatibleNetwork = quote.items.some(
                item => item.network !== wallet.network
            );


            if (incompatibleNetwork) {

                return errorResponse(
                    "A rede da carteira não é compatível com todos os NFTs.",
                    422
                );

            }


            const now = new Date().toISOString();


            // Criar pedido pendente
            const order: Order = {

                id: crypto.randomUUID(),

                userId,

                idempotencyKey,

                requestFingerprint: fingerprint,

                status: "pending",

                items: structuredClone(quote.items),

                summary: structuredClone(quote.summary),

                coupon: quote.coupon,

                wallet: structuredClone(wallet),

                collector: {

                    displayName:
                        body.collector.displayName.trim(),

                    email:
                        body.collector.email.trim().toLowerCase(),

                    observation:
                        body.collector.observation.trim()

                },

                failureReason: null,

                transactionId: null,

                createdAt: now,

                updatedAt: now,

                confirmedAt: null

            };


            // Persistir antes de iniciar o processamento
            saveOrder(order);


            // Processar pagamento independentemente da resposta
            scheduleOrderProcessing(order);


            // Simular timeout após criação do pedido
            if (consumeOrderTimeout()) {

                await delay(12000);

            }


            return HttpResponse.json(
                order,
                { status: 201 }
            );

        }
    ),


    // Consultar pedidos da conta
    http.get(
        "/api/orders",
        async ({ request }) => {

            await delay(300);

            const userId = getAuthenticatedUserId(request);

            if (!userId) return unauthorized();


            const orders = getUserOrders(userId)

                .map(resolveOrder)

                .sort(
                    (a, b) =>
                        b.createdAt.localeCompare(a.createdAt)
                );


            return HttpResponse.json(orders);

        }
    ),


    // Consultar pedido específico
    http.get(
        "/api/orders/:id",
        async ({ request, params }) => {

            await delay(300);

            const userId = getAuthenticatedUserId(request);

            if (!userId) return unauthorized();


            const order = getOrderById(
                userId,
                String(params.id)
            );


            if (!order) {

                return errorResponse(
                    "Pedido não encontrado.",
                    404
                );

            }


            return HttpResponse.json(
                resolveOrder(order)
            );

        }
    )

];