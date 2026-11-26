import { http, HttpResponse } from "msw";

import { authHandlers } from "./handlers/auth.handlers";
import { nftHandlers } from "./handlers/nft.handlers";
import { cartHandlers } from "./handlers/cart.handlers";

export const handlers = [

    ...authHandlers,
    ...nftHandlers,
    ...cartHandlers,

    http.get("/api/health", () => {

        return HttpResponse.json({
            status: "ok",
            message: "API funcionando!"
        });

    })

];