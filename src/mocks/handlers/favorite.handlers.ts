import { http, HttpResponse, delay } from "msw";

import {
    getFavorites,
    addFavorite,
    removeFavorite
} from "@/mocks/db/favorites";

import { getNFTById } from "@/mocks/db/nfts";

import {
    getAuthenticatedUserId
} from "@/mocks/utils/auth.utils";

export const favoriteHandlers = [

    http.get("/api/favorites", async ({ request }) => {

        await delay(300);

        const userId = getAuthenticatedUserId(request);

        if (!userId) {

            return HttpResponse.json(
                { message: "Sessão inválida ou expirada." },
                { status: 401 }
            );

        }

        return HttpResponse.json({
            nftIds: getFavorites(userId)
        });

    }),

    http.post("/api/favorites/:nftId", async ({
        request,
        params
    }) => {

        await delay(400);

        const userId = getAuthenticatedUserId(request);

        if (!userId) {

            return HttpResponse.json(
                { message: "Sessão inválida ou expirada." },
                { status: 401 }
            );

        }

        const nftId = String(params.nftId);

        if (!getNFTById(nftId)) {

            return HttpResponse.json(
                { message: "NFT não encontrado." },
                { status: 404 }
            );

        }

        return HttpResponse.json({
            nftIds: addFavorite(userId, nftId)
        });

    }),

    http.delete("/api/favorites/:nftId", async ({
        request,
        params
    }) => {

        await delay(400);

        const userId = getAuthenticatedUserId(request);

        if (!userId) {

            return HttpResponse.json(
                { message: "Sessão inválida ou expirada." },
                { status: 401 }
            );

        }

        return HttpResponse.json({
            nftIds: removeFavorite(
                userId,
                String(params.nftId)
            )
        });

    })

];