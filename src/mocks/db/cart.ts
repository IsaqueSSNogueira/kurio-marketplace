import type { Cart } from "@/types/cart.types";

const STORAGE_KEY = "kurio_carts";

type CartStorage = Record<string, Cart>;

const createEmptyCart = (): Cart => ({
    items: [],
    coupon: null
});

const readCarts = (): CartStorage => {

    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return {};

    try {
        return JSON.parse(stored) as CartStorage;
    } catch {
        return {};
    }

};

const saveCarts = (carts: CartStorage) => {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(carts)
    );

};

export const getCart = (ownerId: string): Cart => {

    const carts = readCarts();

    return carts[ownerId] ?? createEmptyCart();

};

export const saveCart = (
    ownerId: string,
    cart: Cart
) => {

    const carts = readCarts();

    carts[ownerId] = cart;

    saveCarts(carts);

};

export const clearCart = (ownerId: string) => {

    const carts = readCarts();

    delete carts[ownerId];

    saveCarts(carts);

};

export const resetCarts = () => {

    localStorage.removeItem(STORAGE_KEY);

};