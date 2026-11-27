import type { OrderStatus } from "./order.types";

export type NFTUpdatedEvent = {
    eventId: string;
    nftId: string;
    version: number;
    occurredAt: string;
};

export type OrderUpdatedEvent = {
    eventId: string;
    orderId: string;
    userId: string;
    status: OrderStatus;
    version: number;
    occurredAt: string;
};

export interface ServerToClientEvents {

    "connection.ready": () => void;

    "nft.updated": (event: NFTUpdatedEvent) => void;

    "order.updated": (event: OrderUpdatedEvent) => void;

}

export interface ClientToServerEvents {

    "session.subscribe": (token: string) => void;

}