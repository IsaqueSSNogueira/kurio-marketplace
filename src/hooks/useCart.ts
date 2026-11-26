import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { cartService } from "@/services/cart.service";
import { getToken } from "@/services/token";
import { useAuth } from "./useAuth";

import type {
    CartResponse,
    AddCartItemRequest
} from "@/types/cart.types";


type CartItemIdentifier = {
    nftId: string;
    editionId: string;
};


type UpdateCartItem = CartItemIdentifier & {
    quantity: number;
};


export const cartKeys = {

    all: ["cart"] as const,

    owner: (ownerId: string) => [
        "cart",
        ownerId
    ] as const

};


export const useCart = () => {

    const queryClient = useQueryClient();

    const {
        user,
        isLoading: isAuthLoading,
        session,
        login,
        logout
    } = useAuth();

    const ownerId = user?.id ?? "guest";

    const token = getToken();

    const queryKey = cartKeys.owner(ownerId);

    const isReady =
        !isAuthLoading &&
        !session.isError &&
        !login.isPending &&
        !logout.isPending &&
        (!token || Boolean(user));


    // Consultar carrinho
    const cart = useQuery({

        queryKey,

        queryFn: ({ signal }) =>
            cartService.get(signal),

        enabled: isReady,

        staleTime: 15_000

    });


    // Sincroniza o cache com a resposta da API
    const syncCart = async (data: CartResponse) => {

        if (getToken() !== token) return;

        await queryClient.cancelQueries({
            queryKey,
            exact: true
        });

        if (getToken() !== token) return;

        queryClient.setQueryData(
            queryKey,
            data
        );

        await queryClient.invalidateQueries({
            queryKey,
            exact: true
        });

    };


    const ensureReady = () => {

        if (!isReady || getToken() !== token) {
            throw new Error("Aguarde a validação da sessão.");
        }

    };


    // Adicionar NFT
    const addItem = useMutation({

        mutationFn: (data: AddCartItemRequest) => {

            ensureReady();

            return cartService.add(data);

        },

        onSuccess: syncCart

    });


    // Alterar quantidade
    const updateItem = useMutation({

        mutationFn: ({
            nftId,
            editionId,
            quantity
        }: UpdateCartItem) => {

            ensureReady();

            return cartService.update(
                nftId,
                editionId,
                { quantity }
            );

        },

        onSuccess: syncCart

    });


    // Remover NFT
    const removeItem = useMutation({

        mutationFn: ({
            nftId,
            editionId
        }: CartItemIdentifier) => {

            ensureReady();

            return cartService.remove(
                nftId,
                editionId
            );

        },

        onSuccess: syncCart

    });


    // Aplicar cupom
    const applyCoupon = useMutation({

        mutationFn: (code: string) => {

            ensureReady();

            return cartService.applyCoupon({ code });

        },

        onSuccess: syncCart

    });


    // Remover cupom
    const removeCoupon = useMutation({

        mutationFn: () => {

            ensureReady();

            return cartService.removeCoupon();

        },

        onSuccess: syncCart

    });


    // Revalidar carrinho
    const quote = useMutation({

        mutationFn: () => {

            ensureReady();

            return cartService.quote();

        },

        onSuccess: syncCart

    });


    return {

        cart,

        items: isReady ? cart.data?.items ?? [] : [],

        summary: isReady ? cart.data?.summary : undefined,

        coupon: isReady ? cart.data?.coupon ?? null : null,

        totalQuantity: isReady
            ? cart.data?.totalQuantity ?? 0
            : 0,

        isReady,

        isLoading: !isReady || cart.isPending,

        isError: cart.isError,

        isUpdating:
            addItem.isPending ||
            updateItem.isPending ||
            removeItem.isPending ||
            applyCoupon.isPending ||
            removeCoupon.isPending,

        addItem,
        updateItem,
        removeItem,
        applyCoupon,
        removeCoupon,
        quote

    };

};