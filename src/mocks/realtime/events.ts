import { getSession } from "@/mocks/db/sessions";

import type {
    NFTUpdatedEvent,
    OrderUpdatedEvent
} from "@/types/realtime.types";

type RealtimeClient = {

    token: string | null;

    emitNFT: (event: NFTUpdatedEvent) => void;

    emitOrder: (event: OrderUpdatedEvent) => void;

};

const clients = new Set<RealtimeClient>();


export const registerClient = (client: RealtimeClient) => {

    clients.add(client);

    return () => {

        clients.delete(client);

    };

};


export const emitNFTUpdated = (event: NFTUpdatedEvent) => {

    for (const client of clients) {

        client.emitNFT(event);

    }

};


export const emitOrderUpdated = (event: OrderUpdatedEvent) => {

    for (const client of clients) {

        if (!client.token) continue;

        const session = getSession(client.token);

        if (session?.userId !== event.userId) continue;

        client.emitOrder(event);

    }

};