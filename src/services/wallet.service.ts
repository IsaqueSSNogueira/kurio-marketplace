import { api } from "./api";

import type {
    Wallet,
    CreateWalletRequest,
    UpdateWalletRequest
} from "@/types/wallet.types";


export const walletService = {

    async get(signal?: AbortSignal): Promise<Wallet[]> {

        const response = await api.get<Wallet[]>(
            "/wallets",
            { signal }
        );

        return response.data;

    },


    async create(
        data: CreateWalletRequest
    ): Promise<Wallet> {

        const response = await api.post<Wallet>(
            "/wallets",
            data
        );

        return response.data;

    },


    async update(
        walletId: string,
        data: UpdateWalletRequest
    ): Promise<Wallet> {

        const response = await api.patch<Wallet>(
            `/wallets/${encodeURIComponent(walletId)}`,
            data
        );

        return response.data;

    }

};