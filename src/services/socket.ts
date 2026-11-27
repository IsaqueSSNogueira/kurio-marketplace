import { io } from "socket.io-client";

import type { Socket } from "socket.io-client";

import type {
    ServerToClientEvents,
    ClientToServerEvents
} from "@/types/realtime.types";

export const socket: Socket<
    ServerToClientEvents,
    ClientToServerEvents
> = io(window.location.origin, {

    autoConnect: false,

    transports: ["websocket"],

    reconnection: true,

    reconnectionAttempts: Infinity,

    reconnectionDelay: 1000,

    reconnectionDelayMax: 5000,

    timeout: 10000

});