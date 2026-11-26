import Decimal from "decimal.js";

import { getCart } from "@/mocks/db/cart";
import { saveQuote } from "@/mocks/db/orders";

import { buildCartResponse } from "./cart.utils";

import type {
    CheckoutQuote,
    CreateOrderRequest
} from "@/types/order.types";

import type {
    CartResponse
} from "@/types/cart.types";


const QUOTE_DURATION = 5 * 60 * 1000;


// Criar cotação de pagamento
export const createCheckoutQuote = (
    userId: string
): CheckoutQuote => {

    const cart = getCart(userId);

    const response = buildCartResponse(cart);

    const now = Date.now();


    const quote: CheckoutQuote = {

        id: crypto.randomUUID(),

        userId,

        items: structuredClone(response.items),

        summary: structuredClone(response.summary),

        coupon: response.coupon,

        createdAt: new Date(now).toISOString(),

        expiresAt: new Date(
            now + QUOTE_DURATION
        ).toISOString()

    };


    saveQuote(quote);

    return quote;

};


// Verificar se a cotação expirou
export const isQuoteExpired = (
    quote: CheckoutQuote
): boolean => {

    return (
        new Date(quote.expiresAt).getTime() <=
        Date.now()
    );

};


// Verificar se o carrinho pode ser comprado
export const validateCheckoutCart = (
    cart: CartResponse
): string | null => {

    if (cart.items.length === 0) {

        return "Seu carrinho está vazio.";

    }


    if (cart.items.some(item => !item.isAvailable)) {

        return "Existem NFTs indisponíveis no carrinho.";

    }


    if (
        cart.coupon !== null &&
        cart.coupon !== "KURIO10"
    ) {

        return "O cupom aplicado não é mais válido.";

    }


    return null;

};


// Comparar carrinho atual com cotação
export const hasQuoteChanged = (
    quote: CheckoutQuote,
    cart: CartResponse
): boolean => {

    if (
        quote.items.length !== cart.items.length ||
        quote.coupon !== cart.coupon
    ) {

        return true;

    }


    const hasChangedItems = quote.items.some(
        quotedItem => {

            const currentItem = cart.items.find(
                item =>
                    item.nftId === quotedItem.nftId &&
                    item.editionId === quotedItem.editionId
            );


            if (!currentItem) return true;


            return (

                currentItem.quantity !==
                    quotedItem.quantity ||

                !currentItem.isAvailable ||

                currentItem.network !==
                    quotedItem.network ||

                !new Decimal(currentItem.unitPrice).equals(
                    quotedItem.unitPrice
                ) ||

                !new Decimal(currentItem.subtotal).equals(
                    quotedItem.subtotal
                )

            );

        }
    );


    if (hasChangedItems) return true;


    const summaryKeys = [
        "subtotal",
        "discount",
        "networkFee",
        "total"
    ] as const;


    return summaryKeys.some(
        key =>
            !new Decimal(cart.summary[key]).equals(
                quote.summary[key]
            )
    );

};


// Identificar o conteúdo de uma tentativa
export const createRequestFingerprint = (
    data: CreateOrderRequest
): string => {

    return JSON.stringify({

        quoteId: data.quoteId,

        walletId: data.walletId,

        collector: {

            displayName:
                data.collector.displayName.trim(),

            email:
                data.collector.email.trim().toLowerCase(),

            observation:
                data.collector.observation.trim()

        }

    });

};