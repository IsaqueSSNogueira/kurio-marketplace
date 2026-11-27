import {
    getNFTs,
    saveNFTs
} from "@/mocks/db/nfts";

import {
    getCart,
    saveCart
} from "@/mocks/db/cart";

import {
    getOrderById,
    saveOrder
} from "@/mocks/db/orders";

import {
    emitNFTUpdated,
    emitOrderUpdated
} from "@/mocks/realtime/events";

import type { Order } from "@/types/order.types";

import Decimal from "decimal.js";


const PAYMENT_DURATION = 2000;


// Notificar alteração do pedido
const notifyOrder = (order: Order) => {

    emitOrderUpdated({

        eventId: `order:${order.id}:${order.updatedAt}`,

        orderId: order.id,

        userId: order.userId,

        status: order.status,

        version: new Date(order.updatedAt).getTime(),

        occurredAt: order.updatedAt

    });

};


// Recusar pagamento
const refuseOrder = (
    order: Order,
    reason: string
): Order => {

    const updatedOrder: Order = {

        ...order,

        status: "refused",

        failureReason: reason,

        updatedAt: new Date().toISOString()

    };

    saveOrder(updatedOrder);

    notifyOrder(updatedOrder);

    return updatedOrder;

};


// Processar pagamento pendente
export const processOrder = (
    order: Order
): Order => {

    const currentOrder = getOrderById(
        order.userId,
        order.id
    );

    if (!currentOrder) return order;

    if (currentOrder.status !== "pending") {
        return currentOrder;
    }


    const elapsedTime =
        Date.now() -
        new Date(currentOrder.createdAt).getTime();


    if (elapsedTime < PAYMENT_DURATION) {
        return currentOrder;
    }


    // Cenário de pagamento recusado
    const paymentScenario = localStorage.getItem(
        "kurio_payment_scenario"
    );

    if (paymentScenario === "refused") {

        return refuseOrder(
            currentOrder,
            "O pagamento foi recusado pela carteira simulada."
        );

    }


    const nfts = getNFTs();

    const updatedNFTIds = new Set<string>();


    // Validar estoque e preço antes de confirmar
    for (const item of currentOrder.items) {

        const nft = nfts.find(
            nft => nft.id === item.nftId
        );

        const edition = nft?.editions.find(
            edition => edition.id === item.editionId
        );


        if (
            !nft ||
            !edition ||
            edition.availableQuantity < item.quantity ||
            nft.network !== currentOrder.wallet.network
        ) {

            return refuseOrder(
                currentOrder,
                "O estoque ou a rede de um NFT foi alterado."
            );

        }


        if (
            !new Decimal(edition.price).equals(
                item.unitPrice
            )
        ) {

            return refuseOrder(
                currentOrder,
                "O preço de um NFT foi alterado durante o pagamento."
            );

        }

    }


    // Atualizar estoque
    for (const item of currentOrder.items) {

        const nft = nfts.find(
            nft => nft.id === item.nftId
        );

        const edition = nft?.editions.find(
            edition => edition.id === item.editionId
        );

        if (!nft || !edition) continue;


        edition.availableQuantity -= item.quantity;

        nft.version += 1;

        updatedNFTIds.add(nft.id);

    }


    // Remover somente as quantidades compradas
    const cart = getCart(currentOrder.userId);


    for (const purchasedItem of currentOrder.items) {

        const cartItem = cart.items.find(
            item =>
                item.nftId === purchasedItem.nftId &&
                item.editionId === purchasedItem.editionId
        );

        if (!cartItem) continue;


        cartItem.quantity = Math.max(
            0,
            cartItem.quantity - purchasedItem.quantity
        );

    }


    cart.items = cart.items.filter(
        item => item.quantity > 0
    );

    if (cart.items.length === 0) {
        cart.coupon = null;
    }


    const now = new Date().toISOString();


    const confirmedOrder: Order = {

        ...currentOrder,

        status: "confirmed",

        transactionId: `SIM-${crypto.randomUUID()}`,

        failureReason: null,

        updatedAt: now,

        confirmedAt: now

    };


    // Persistir alterações antes de emitir eventos
    saveNFTs(nfts);

    saveCart(currentOrder.userId, cart);

    saveOrder(confirmedOrder);


    // Notificar alterações de estoque
    for (const nft of nfts) {

        if (!updatedNFTIds.has(nft.id)) continue;


        emitNFTUpdated({

            eventId: `nft:${nft.id}:${nft.version}`,

            nftId: nft.id,

            version: nft.version,

            occurredAt: now

        });

    }


    // Notificar confirmação do pedido
    notifyOrder(confirmedOrder);


    return confirmedOrder;

};