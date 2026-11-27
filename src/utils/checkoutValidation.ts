import Decimal from "decimal.js";

import type { CheckoutQuote } from "@/types/order.types";
import type { CartResponse } from "@/types/cart.types";


export const hasCheckoutChanged = (
    quote: CheckoutQuote,
    cart: CartResponse
): boolean => {

    if (
        quote.items.length !== cart.items.length ||
        quote.coupon !== cart.coupon
    ) {

        return true;

    }


    const hasChangedItems = quote.items.some(item => {

        const current = cart.items.find(
            current =>
                current.nftId === item.nftId &&
                current.editionId === item.editionId
        );

        if (!current) return true;

        return (

            !current.isAvailable ||

            current.quantity !== item.quantity ||

            current.availableQuantity !== item.availableQuantity ||

            current.network !== item.network ||

            !new Decimal(current.unitPrice)
                .equals(item.unitPrice)

        );

    });


    return (

        hasChangedItems ||

        !new Decimal(cart.summary.subtotal)
            .equals(quote.summary.subtotal) ||

        !new Decimal(cart.summary.discount)
            .equals(quote.summary.discount) ||

        !new Decimal(cart.summary.networkFee)
            .equals(quote.summary.networkFee) ||

        !new Decimal(cart.summary.total)
            .equals(quote.summary.total)

    );

};