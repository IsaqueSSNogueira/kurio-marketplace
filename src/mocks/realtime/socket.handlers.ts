import { ws } from "msw";
import { toSocketIo } from "@mswjs/socket.io-binding";

import { getSession } from "@/mocks/db/sessions";
import { registerClient } from "./events";

import type {
    NFTUpdatedEvent,
    OrderUpdatedEvent
} from "@/types/realtime.types";


const socketLink = ws.link("*");


export const socketHandlers = [

    socketLink.addEventListener("connection", (connection) => {

        if (connection.client.url.pathname !== "/socket.io/") {
            return;
        }

        console.info("[MSW Socket.IO] Conexão interceptada");

        const io = toSocketIo(connection);

        const client = {

            token: null as string | null,

            emitNFT: (event: NFTUpdatedEvent) => {

                io.client.emit("nft.updated", event);

            },

            emitOrder: (event: OrderUpdatedEvent) => {

                io.client.emit("order.updated", event);

            }

        };


        const unregister = registerClient(client);


        io.client.on("session.subscribe", (_event, token) => {

            client.token = null;

            if (
                typeof token === "string" &&
                token &&
                getSession(token)
            ) {

                client.token = token;

                console.info("[MSW Socket.IO] Sessão inscrita");

            }

        });


        connection.client.addEventListener("close", () => {

            unregister();

        });

    })

];