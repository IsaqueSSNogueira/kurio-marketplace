import {
    useQuery,
    useMutation,
    useQueryClient,
    useIsMutating
} from "@tanstack/react-query";

import { useAuth } from "./useAuth";

import { favoriteService } from "@/services/favorite.service";
import { getToken } from "@/services/token";

import type {
    FavoritesResponse
} from "@/types/favorite.types";

export const favoriteKeys = {

    all: ["favorites"] as const,

    owner: (userId: string, token: string) =>
        ["favorites", userId, token] as const

};

type ToggleFavorite = {
    nftId: string;
    isFavorite: boolean;
};

export const useFavorites = () => {

    const {
        user,
        isLoading: isAuthLoading,
        isAuthChanging
    } = useAuth();

    const queryClient = useQueryClient();

    const token = getToken() ?? "";

    const isReady = Boolean(
        user &&
        token &&
        !isAuthLoading &&
        !isAuthChanging
    );

    const queryKey = favoriteKeys.owner(
        user?.id ?? "",
        token
    );

    const mutationKey = [
        ...queryKey,
        "toggle"
    ];

    const isUpdating = useIsMutating({
        mutationKey
    }) > 0;

    const query = useQuery({

        queryKey,

        queryFn: ({ signal }) =>
            favoriteService.get(signal),

        enabled: isReady,

        staleTime: 30000

    });

    const ensureSession = () => {

        if (
            !isReady ||
            getToken() !== token ||
            queryClient.isMutating({
                mutationKey: ["auth", "login"]
            }) ||
            queryClient.isMutating({
                mutationKey: ["auth", "logout"]
            })
        ) {

            throw new Error("Sessão inválida.");

        }

    };

    const toggleFavorite = useMutation({

        mutationKey,

        mutationFn: ({
            nftId,
            isFavorite
        }: ToggleFavorite) => {

            ensureSession();

            return isFavorite
                ? favoriteService.remove(nftId)
                : favoriteService.add(nftId);

        },

        onMutate: async ({
            nftId,
            isFavorite
        }) => {

            ensureSession();

            await queryClient.cancelQueries({
                queryKey,
                exact: true
            });

            ensureSession();

            const previous =
                queryClient.getQueryData<FavoritesResponse>(
                    queryKey
                );

            queryClient.setQueryData<FavoritesResponse>(
                queryKey,
                current => ({

                    nftIds: isFavorite

                        ? (current?.nftIds ?? []).filter(
                            id => id !== nftId
                        )

                        : [...new Set([
                            ...(current?.nftIds ?? []),
                            nftId
                        ])]

                })
            );

            return {
                previous,
                queryKey,
                token
            };

        },

        onError: (_error, _variables, context) => {

            if (
                context &&
                getToken() === context.token
            ) {

                if (context.previous) {

                    queryClient.setQueryData(
                        context.queryKey,
                        context.previous
                    );

                } else {

                    queryClient.removeQueries({
                        queryKey: context.queryKey,
                        exact: true
                    });

                }

            }

        },

        onSuccess: (data, _variables, context) => {

            if (
                context &&
                getToken() === context.token
            ) {

                queryClient.setQueryData(
                    context.queryKey,
                    data
                );

            }

        },

        onSettled: async (
            _data,
            _error,
            _variables,
            context
        ) => {

            if (
                context &&
                getToken() === context.token
            ) {

                await queryClient.invalidateQueries({
                    queryKey: context.queryKey,
                    exact: true
                });

            }

        }

    });

    const favoriteIds = isReady
        ? query.data?.nftIds ?? []
        : [];

    return {

        favoriteIds,

        isFavorite: (nftId: string) =>
            favoriteIds.includes(nftId),

        isReady,

        isLoading: isReady && query.isPending,

        isError: isReady && query.isError,

        isUpdating,

        query,

        toggleFavorite

    };

};