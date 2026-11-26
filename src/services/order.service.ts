import { api } from "./api";

import type {
    Order,
    CheckoutQuote,
    CreateOrderRequest
} from "@/types/order.types";


export const orderService = {

    async quote(): Promise<CheckoutQuote> {

        const response = await api.post<CheckoutQuote>(
            "/orders/quote"
        );

        return response.data;

    },


    async create(
        data: CreateOrderRequest,
        idempotencyKey: string
    ): Promise<Order> {

        const response = await api.post<Order>(
            "/orders",
            data,
            {
                headers: {
                    "Idempotency-Key": idempotencyKey
                }
            }
        );

        return response.data;

    },


    async list(
        signal?: AbortSignal
    ): Promise<Order[]> {

        const response = await api.get<Order[]>(
            "/orders",
            { signal }
        );

        return response.data;

    },


    async getById(
        orderId: string,
        signal?: AbortSignal
    ): Promise<Order> {

        const response = await api.get<Order>(
            `/orders/${encodeURIComponent(orderId)}`,
            { signal }
        );

        return response.data;

    }

};