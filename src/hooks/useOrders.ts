import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { useEffect } from "react";

import { orderService } from "@/services/order.service";

import { getToken } from "@/services/token";

import {
    getCheckoutAttempt,
    createCheckoutAttempt,
    saveCheckoutAttempt,
    clearCheckoutAttempt
} from "@/services/checkoutAttempt";

import { useAuth } from "./useAuth";

import type {
    CreateOrderRequest
} from "@/types/order.types";


export const orderKeys = {

    all: ["orders"] as const,

    owner: (
        userId: string,
        token: string | null
    ) => [
        "orders",
        userId,
        token
    ] as const,

    detail: (
        userId: string,
        token: string | null,
        orderId: string
    ) => [
        "orders",
        userId,
        token,
        "detail",
        orderId
    ] as const

};


export const useOrders = (
    orderId?: string
) => {

    const queryClient = useQueryClient();

    const {
        user,
        isLoading: isAuthLoading,
        isAuthChanging,
        session
    } = useAuth();


    const token = getToken();

    const userId = user?.id ?? "";


    const isReady =
        Boolean(user && token) &&
        !isAuthLoading &&
        !isAuthChanging &&
        !session.isError;


    const queryKey = orderKeys.owner(
        userId,
        token
    );


    const ensureSession = () => {

        if (
            !isReady ||
            getToken() !== token ||
            queryClient.isMutating({
                mutationKey: ["auth"]
            }) > 0
        ) {

            throw new Error(
                "Sessão inválida ou em atualização."
            );

        }

    };


    // Listar pedidos
    const orders = useQuery({

        queryKey,

        queryFn: ({ signal }) =>
            orderService.list(signal),

        enabled: isReady,

        staleTime: 10000,

        refetchInterval: query =>

            query.state.data?.some(
                order => order.status === "pending"
            )
                ? 1000
                : false

    });


    // Consultar pedido específico
    const order = useQuery({

        queryKey: orderKeys.detail(
            userId,
            token,
            orderId ?? ""
        ),

        queryFn: ({ signal }) =>
            orderService.getById(
                orderId!,
                signal
            ),

        enabled:
            isReady &&
            Boolean(orderId),

        refetchInterval: query =>

            query.state.data?.status === "pending"
                ? 1000
                : false,

        refetchOnWindowFocus: true,

        retry: 1

    });


    // Gerar cotação
    const quote = useMutation({

        mutationFn: () => {

            ensureSession();

            return orderService.quote();

        }

    });


    // Criar pedido
    const createOrder = useMutation({

        mutationFn: async (
            data: CreateOrderRequest
        ) => {

            ensureSession();


            const attempt = createCheckoutAttempt(
                userId,
                data
            );


            const result = await orderService.create(
                attempt.data,
                attempt.idempotencyKey
            );


            saveCheckoutAttempt(
                userId,
                {
                    ...attempt,
                    orderId: result.id
                }
            );


            return result;

        },

        onSuccess: async data => {

            if (getToken() !== token) return;


            queryClient.setQueryData(

                orderKeys.detail(
                    userId,
                    token,
                    data.id
                ),

                data

            );


            await queryClient.invalidateQueries({
                queryKey
            });

        }

    });


    // Recuperar tentativa anterior
    const recoverOrder = useMutation({

        mutationFn: async () => {

            ensureSession();


            const attempt = getCheckoutAttempt(userId);


            if (!attempt) {

                throw new Error(
                    "Nenhuma tentativa de pagamento encontrada."
                );

            }


            const result = attempt.orderId

                ? await orderService.getById(
                    attempt.orderId
                )

                : await orderService.create(
                    attempt.data,
                    attempt.idempotencyKey
                );


            saveCheckoutAttempt(
                userId,
                {
                    ...attempt,
                    orderId: result.id
                }
            );


            return result;

        },

        onSuccess: async data => {

            if (getToken() !== token) return;


            queryClient.setQueryData(

                orderKeys.detail(
                    userId,
                    token,
                    data.id
                ),

                data

            );


            await queryClient.invalidateQueries({
                queryKey
            });

        }

    });


    // Sincronizar estado após finalizar pagamento
    useEffect(() => {

        const currentOrder = order.data;

        if (
            !isReady ||
            !currentOrder ||
            getToken() !== token ||
            currentOrder.userId !== userId ||
            currentOrder.status === "pending"
        ) return;


        const attempt = getCheckoutAttempt(userId);


        if (
            attempt?.orderId === currentOrder.id ||
            attempt?.idempotencyKey ===
                currentOrder.idempotencyKey
        ) {

            clearCheckoutAttempt(userId);

        }


        if (currentOrder.status === "confirmed") {

            void queryClient.invalidateQueries({
                queryKey: ["cart", userId, token]
            });

            void queryClient.invalidateQueries({
                queryKey: ["nfts"]
            });

        }

    }, [
        order.data,
        isReady,
        userId,
        token,
        queryClient
    ]);


    return {

        orders: isReady
            ? orders.data ?? []
            : [],

        order: isReady
            ? order.data ?? null
            : null,

        ordersQuery: orders,

        orderQuery: order,

        isReady,

        isLoading:
            isAuthLoading ||
            (isReady && orders.isPending),

        isError:
            session.isError ||
            (isReady && orders.isError),

        isPurchasing:
            createOrder.isPending ||
            recoverOrder.isPending,

        quote,

        createOrder,

        recoverOrder

    };

};