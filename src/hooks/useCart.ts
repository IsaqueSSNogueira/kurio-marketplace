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

    owner: (
        ownerId: string,
        token: string | null
    ) => [
        "cart",
        ownerId,
        token
    ] as const

};


export const useCart = () => {

    const queryClient = useQueryClient();

    const {
        user,
        isLoading: isAuthLoading,
        isAuthChanging,
        session
    } = useAuth();


    const token = getToken();

    const ownerId = user?.id ?? "guest";

    const queryKey = cartKeys.owner(
        ownerId,
        token
    );


    const isReady =
        !isAuthLoading &&
        !isAuthChanging &&
        !session.isError &&
        (!token || Boolean(user));


    // Consultar carrinho
    const cart = useQuery({

        queryKey,

        queryFn: ({ signal }) =>
            cartService.get(signal),

        enabled: isReady,

        staleTime: 15_000

    });


    // Capturar a sessão no início da operação
    const captureSession = () => {

        if (!isReady || getToken() !== token) {

            throw new Error(
                "Aguarde a validação da sessão."
            );

        }

        return {
            token,
            queryKey
        };

    };


    // Sincronizar o cache da sessão original
    const syncCart = async (
        data: CartResponse,
        _variables: unknown,
        context: ReturnType<typeof captureSession> | undefined
    ) => {

        if (!context) return;

        if (getToken() !== context.token) return;

        const mutationState = queryClient.isMutating({

            predicate: (mutation) => {

                const key = mutation.options.mutationKey;

                return (
                    key?.[0] === "auth" &&
                    (
                        key?.[1] === "login" ||
                        key?.[1] === "logout"
                    )
                );

            }

        });

        if (mutationState > 0) return;


        await queryClient.cancelQueries({

            queryKey: context.queryKey,

            exact: true

        });


        if (getToken() !== context.token) return;


        queryClient.setQueryData(

            context.queryKey,

            data

        );


        await queryClient.invalidateQueries({

            queryKey: context.queryKey,

            exact: true

        });

    };


    // Adicionar NFT
    const addItem = useMutation({

        mutationFn: (data: AddCartItemRequest) => {

            captureSession();

            return cartService.add(data);

        },

        onMutate: captureSession,

        onSuccess: syncCart

    });


    // Alterar quantidade
    const updateItem = useMutation({

        mutationFn: ({
            nftId,
            editionId,
            quantity
        }: UpdateCartItem) => {

            captureSession();

            return cartService.update(
                nftId,
                editionId,
                { quantity }
            );

        },

        onMutate: captureSession,

        onSuccess: syncCart

    });


    // Remover NFT
    const removeItem = useMutation({

        mutationFn: ({
            nftId,
            editionId
        }: CartItemIdentifier) => {

            captureSession();

            return cartService.remove(
                nftId,
                editionId
            );

        },

        onMutate: captureSession,

        onSuccess: syncCart

    });


    // Aplicar cupom
    const applyCoupon = useMutation({

        mutationFn: (code: string) => {

            captureSession();

            return cartService.applyCoupon({ code });

        },

        onMutate: captureSession,

        onSuccess: syncCart

    });


    // Remover cupom
    const removeCoupon = useMutation({

        mutationFn: () => {

            captureSession();

            return cartService.removeCoupon();

        },

        onMutate: captureSession,

        onSuccess: syncCart

    });


    // Revalidar carrinho
    const quote = useMutation({

        mutationFn: () => {

            captureSession();

            return cartService.quote();

        },

        onMutate: captureSession,

        onSuccess: syncCart

    });


    return {

        cart,

        items: isReady
            ? cart.data?.items ?? []
            : [],

        summary: isReady
            ? cart.data?.summary
            : undefined,

        coupon: isReady
            ? cart.data?.coupon ?? null
            : null,

        totalQuantity: isReady
            ? cart.data?.totalQuantity ?? 0
            : 0,

        isReady,

        isLoading:
            !session.isError &&
            (!isReady || cart.isPending),

        isError:
            session.isError || cart.isError,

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