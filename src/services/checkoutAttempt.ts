import type {
    CreateOrderRequest
} from "@/types/order.types";


type CheckoutAttempt = {

    idempotencyKey: string;

    data: CreateOrderRequest;

    orderId: string | null;

};


const getStorageKey = (userId: string) =>
    `kurio_checkout_attempt_${userId}`;


// Recuperar tentativa
export const getCheckoutAttempt = (
    userId: string
): CheckoutAttempt | null => {

    try {

        const stored = localStorage.getItem(
            getStorageKey(userId)
        );

        return stored
            ? JSON.parse(stored) as CheckoutAttempt
            : null;

    } catch {

        return null;

    }

};


// Salvar tentativa
export const saveCheckoutAttempt = (
    userId: string,
    attempt: CheckoutAttempt
) => {

    localStorage.setItem(
        getStorageKey(userId),
        JSON.stringify(attempt)
    );

};


// Iniciar tentativa
export const createCheckoutAttempt = (
    userId: string,
    data: CreateOrderRequest
): CheckoutAttempt => {

    const existing = getCheckoutAttempt(userId);

    if (existing) {

        throw new Error(
            "Já existe uma tentativa de pagamento. Recupere o pedido anterior."
        );

    }


    const attempt: CheckoutAttempt = {

        idempotencyKey: crypto.randomUUID(),

        data,

        orderId: null

    };


    saveCheckoutAttempt(
        userId,
        attempt
    );


    return attempt;

};


// Limpar tentativa
export const clearCheckoutAttempt = (
    userId: string
) => {

    localStorage.removeItem(
        getStorageKey(userId)
    );

};