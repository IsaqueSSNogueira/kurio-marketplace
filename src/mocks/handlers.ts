import { http, HttpResponse } from "msw";

import { authHandlers } from "./handlers/auth.handlers";
import { nftHandlers } from "./handlers/nft.handlers";
import { cartHandlers } from "./handlers/cart.handlers";
import { profileHandlers } from "./handlers/profile.handlers";
import { walletHandlers } from "./handlers/wallet.handlers";
import { orderHandlers } from "./handlers/order.handlers";
import { favoriteHandlers } from "./handlers/favorite.handlers";
import { realtimeHandlers } from "./handlers/realtime.handlers";

export const handlers = [

    ...authHandlers,

    ...nftHandlers,

    ...cartHandlers,

    ...profileHandlers,

    ...walletHandlers,

    ...orderHandlers,

    ...favoriteHandlers,

    ...realtimeHandlers,

    http.get("/api/health", () => {

        return HttpResponse.json({

            status: "ok",

            message: "API funcionando!"

        });

    })

];