import { api } from "./api";

import type {
    CartResponse,
    AddCartItemRequest,
    UpdateCartItemRequest,
    ApplyCouponRequest
} from "@/types/cart.types";


const getItemPath = (nftId: string, editionId: string) => {

    return `/cart/items/${encodeURIComponent(nftId)}/${encodeURIComponent(editionId)}`;

};


export const cartService = {

    // Consultar carrinho
    async get(signal?: AbortSignal): Promise<CartResponse> {

        const response = await api.get<CartResponse>(
            "/cart",
            { signal }
        );

        return response.data;

    },


    // Adicionar NFT
    async add(data: AddCartItemRequest): Promise<CartResponse> {

        const response = await api.post<CartResponse>(
            "/cart/items",
            data
        );

        return response.data;

    },


    // Alterar quantidade
    async update(
        nftId: string,
        editionId: string,
        data: UpdateCartItemRequest
    ): Promise<CartResponse> {

        const response = await api.patch<CartResponse>(
            getItemPath(nftId, editionId),
            data
        );

        return response.data;

    },


    // Remover NFT
    async remove(
        nftId: string,
        editionId: string
    ): Promise<CartResponse> {

        const response = await api.delete<CartResponse>(
            getItemPath(nftId, editionId)
        );

        return response.data;

    },


    // Aplicar cupom
    async applyCoupon(
        data: ApplyCouponRequest
    ): Promise<CartResponse> {

        const response = await api.post<CartResponse>(
            "/cart/coupon",
            data
        );

        return response.data;

    },


    // Remover cupom
    async removeCoupon(): Promise<CartResponse> {

        const response = await api.delete<CartResponse>(
            "/cart/coupon"
        );

        return response.data;

    },


    // Revalidar valores
    async quote(): Promise<CartResponse> {

        const response = await api.post<CartResponse>(
            "/cart/quote"
        );

        return response.data;

    }

};