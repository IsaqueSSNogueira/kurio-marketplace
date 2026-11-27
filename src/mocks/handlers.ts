import {
    http,
    HttpResponse,
    delay
} from "msw";

import { authHandlers } from "./handlers/auth.handlers";
import { nftHandlers } from "./handlers/nft.handlers";
import { cartHandlers } from "./handlers/cart.handlers";
import { profileHandlers } from "./handlers/profile.handlers";
import { walletHandlers } from "./handlers/wallet.handlers";
import { orderHandlers } from "./handlers/order.handlers";
import { favoriteHandlers } from "./handlers/favorite.handlers";
import { realtimeHandlers } from "./handlers/realtime.handlers";
import { scenarioHandlers } from "./handlers/scenario.handlers";

import {
    getScenario,
    consumeRequestFailure
} from "./scenarios/scenarioState";


export const handlers = [

    // Rotas de controle não sofrem interferência dos cenários
    ...scenarioHandlers,

    ...realtimeHandlers,


    // Interceptar requisições da API
    http.all("*", async ({ request }) => {

        const url = new URL(request.url);


        if (
            url.origin !== window.location.origin ||
            !url.pathname.startsWith("/api/") ||
            url.pathname.startsWith("/api/mock/") ||
            url.pathname === "/api/health"
        ) {

            return;

        }


        const scenario = getScenario();

        const failure = consumeRequestFailure();


        if (scenario.latency > 0) {

            await delay(scenario.latency);

        }


        if (failure !== null) {

            return HttpResponse.json(

                {
                    message: "Falha simulada na API."
                },

                {
                    status: failure
                }

            );

        }


        // Continuar para o handler original

    }),


    ...authHandlers,

    ...nftHandlers,

    ...cartHandlers,

    ...profileHandlers,

    ...walletHandlers,

    ...orderHandlers,

    ...favoriteHandlers,


    http.get("/api/health", () => {

        return HttpResponse.json({

            status: "ok",

            message: "API funcionando!"

        });

    })

];