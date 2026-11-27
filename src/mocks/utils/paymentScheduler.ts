import { getOrderById } from "@/mocks/db/orders";
import { processOrder } from "./payment.utils";

import type { Order } from "@/types/order.types";


const PAYMENT_DURATION = 2000;

const scheduledOrders = new Map<
    string,
    ReturnType<typeof setTimeout>
>();


export const scheduleOrderProcessing = (order: Order) => {

    if (
        order.status !== "pending" ||
        scheduledOrders.has(order.id)
    ) return;


    const elapsed =
        Date.now() - new Date(order.createdAt).getTime();

    const remaining = Math.max(
        0,
        PAYMENT_DURATION - elapsed
    );


    const timer = setTimeout(() => {

        scheduledOrders.delete(order.id);

        const current = getOrderById(
            order.userId,
            order.id
        );

        if (!current || current.status !== "pending") {
            return;
        }

        const processed = processOrder(current);

        if (processed.status === "pending") {

            scheduleOrderProcessing(processed);

        }

    }, remaining + 20);


    scheduledOrders.set(order.id, timer);

};


// Cancelar processamentos durante o reset dos mocks
export const clearScheduledOrders = () => {

    scheduledOrders.forEach(timer => {

        clearTimeout(timer);

    });

    scheduledOrders.clear();

};