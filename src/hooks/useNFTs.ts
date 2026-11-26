import {
    useQuery,
    keepPreviousData
} from "@tanstack/react-query";

import { nftService } from "../services/nft.service";
import type { NFTFilters } from "../types/nft.types";

export const nftKeys = {

    all: ["nfts"] as const,

    lists: () =>
        [...nftKeys.all, "list"] as const,

    list: (filters: NFTFilters) =>
        [...nftKeys.lists(), filters] as const,

    detail: (id: string) =>
        [...nftKeys.all, "detail", id] as const

};

export const useNFTs = (filters: NFTFilters) => {

    return useQuery({

        queryKey: nftKeys.list(filters),

        queryFn: ({ signal }) =>
            nftService.list(filters, signal),

        placeholderData: keepPreviousData,

        staleTime: 30_000

    });

};

export const useNFT = (id: string) => {

    return useQuery({

        queryKey: nftKeys.detail(id),

        queryFn: ({ signal }) =>
            nftService.getById(id, signal),

        enabled: Boolean(id),

        staleTime: 30_000

    });

};