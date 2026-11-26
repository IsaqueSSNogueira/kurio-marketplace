import type {
    CartItemDetails,
    CartSummary
} from "./cart.types";

import type { Wallet } from "./wallet.types";


export type OrderStatus =
    | "pending"
    | "confirmed"
    | "refused";


export type CollectorDetails = {

    displayName: string;

    email: string;

    observation: string;

};


export type CheckoutQuote = {

    id: string;

    userId: string;

    items: CartItemDetails[];

    summary: CartSummary;

    coupon: string | null;

    createdAt: string;

    expiresAt: string;

};


export type CreateOrderRequest = {

    quoteId: string;

    walletId: string;

    collector: CollectorDetails;

};


export type Order = {

    id: string;

    userId: string;

    idempotencyKey: string;

    requestFingerprint: string;

    status: OrderStatus;

    items: CartItemDetails[];

    summary: CartSummary;

    coupon: string | null;

    wallet: Wallet;

    collector: CollectorDetails;

    transactionId: string | null;

    failureReason: string | null;

    createdAt: string;

    updatedAt: string;

    confirmedAt: string | null;

};