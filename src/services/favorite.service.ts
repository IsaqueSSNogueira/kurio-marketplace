import { api } from "./api";

import type {
    FavoritesResponse
} from "@/types/favorite.types";

export const favoriteService = {

    get: async (signal?: AbortSignal) => {

        const response = await api.get<FavoritesResponse>(
            "/favorites",
            { signal }
        );

        return response.data;

    },

    add: async (nftId: string) => {

        const response = await api.post<FavoritesResponse>(
            `/favorites/${encodeURIComponent(nftId)}`
        );

        return response.data;

    },

    remove: async (nftId: string) => {

        const response = await api.delete<FavoritesResponse>(
            `/favorites/${encodeURIComponent(nftId)}`
        );

        return response.data;

    }

};