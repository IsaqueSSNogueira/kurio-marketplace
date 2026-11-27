import { setupWorker } from "msw/browser";

import { handlers } from "./handlers";
import { socketHandlers } from "./realtime/socket.handlers";

export const worker = setupWorker(
    ...handlers,
    ...socketHandlers
);

console.log("[MSW] Handlers registrados:", worker.listHandlers());