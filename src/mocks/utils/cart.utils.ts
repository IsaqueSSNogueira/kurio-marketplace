import Decimal from "decimal.js";

import { getNFTById } from "@/mocks/db/nfts";

import type {
    Cart,
    CartResponse,
    CartItemDetails
} from "@/types/cart.types";

export const getCouponRate = (code: string | null) => {

    if (code === "KURIO10") {
        return new Decimal("0.10");
    }

    return new Decimal(0);

};

export const buildCartResponse = (
    cart: Cart
): CartResponse => {

    const items: CartItemDetails[] = cart.items.map(item => {

        const nft = getNFTById(item.nftId);

        const edition = nft?.editions.find(
            edition => edition.id === item.editionId
        );

        const unitPrice = edition?.price ?? "0";

        const subtotal = new Decimal(unitPrice)
            .times(item.quantity)
            .toFixed();

        const availableQuantity = edition?.availableQuantity ?? 0;

        return {
            ...item,

            name: nft?.name ?? "NFT indisponível",

            image: nft?.image ?? "",

            editionName: edition?.name ?? "Indisponível",

            network: nft?.network ?? "",

            unitPrice,

            subtotal,

            availableQuantity,

            isAvailable:
                Boolean(nft && edition) &&
                availableQuantity >= item.quantity
        };

    });

    const subtotal = items.reduce(
        (total, item) => total.plus(item.subtotal),
        new Decimal(0)
    );

    const discount = subtotal.times(
        getCouponRate(cart.coupon)
    );

    const networkFee = new Decimal(
        items.length > 0 ? "0.02" : "0"
    );

    const total = subtotal
        .minus(discount)
        .plus(networkFee);

    return {
        items,

        coupon: cart.coupon,

        totalQuantity: items.reduce(
            (total, item) => total + item.quantity,
            0
        ),

        summary: {
            subtotal: subtotal.toFixed(),
            discount: discount.toFixed(),
            networkFee: networkFee.toFixed(),
            total: total.toFixed()
        }
    };

};