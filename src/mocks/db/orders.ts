import type {
    Order,
    CheckoutQuote
} from "@/types/order.types";


const ORDERS_KEY = "kurio_orders";

const QUOTES_KEY = "kurio_checkout_quotes";


const readStorage = <T>(
    key: string,
    fallback: T
): T => {

    try {

        const value = localStorage.getItem(key);

        return value
            ? JSON.parse(value) as T
            : fallback;

    } catch {

        return fallback;

    }

};


// Consultar todos os pedidos
export const getOrders = (): Order[] => {

    return readStorage<Order[]>(
        ORDERS_KEY,
        []
    );

};


// Consultar pedidos de um usuário
export const getUserOrders = (
    userId: string
): Order[] => {

    return getOrders().filter(
        order => order.userId === userId
    );

};


// Consultar pedido pelo ID
export const getOrderById = (
    userId: string,
    orderId: string
): Order | null => {

    return getUserOrders(userId).find(
        order => order.id === orderId
    ) ?? null;

};


// Consultar tentativa de compra existente
export const getOrderByIdempotencyKey = (
    userId: string,
    idempotencyKey: string
): Order | null => {

    return getUserOrders(userId).find(
        order =>
            order.idempotencyKey === idempotencyKey
    ) ?? null;

};


// Salvar ou atualizar pedido
export const saveOrder = (order: Order) => {

    const orders = getOrders();

    const index = orders.findIndex(
        item => item.id === order.id
    );


    if (index === -1) {

        orders.push(order);

    } else {

        orders[index] = order;

    }


    localStorage.setItem(
        ORDERS_KEY,
        JSON.stringify(orders)
    );

};


// Consultar cotações
export const getQuotes = (): CheckoutQuote[] => {

    return readStorage<CheckoutQuote[]>(
        QUOTES_KEY,
        []
    );

};


// Consultar cotação de um usuário
export const getQuoteById = (
    userId: string,
    quoteId: string
): CheckoutQuote | null => {

    return getQuotes().find(
        quote =>
            quote.id === quoteId &&
            quote.userId === userId
    ) ?? null;

};


// Salvar cotação
export const saveQuote = (quote: CheckoutQuote) => {

    const quotes = getQuotes().filter(
        item =>
            new Date(item.expiresAt).getTime() >
            Date.now()
    );

    quotes.push(quote);

    localStorage.setItem(
        QUOTES_KEY,
        JSON.stringify(quotes)
    );

};


// Reset para testes
export const resetOrders = () => {

    localStorage.removeItem(ORDERS_KEY);

    localStorage.removeItem(QUOTES_KEY);

};