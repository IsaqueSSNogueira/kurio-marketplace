export type CartItem = {
    nftId: string;
    editionId: string;
    quantity: number;
};

export type Cart = {
    items: CartItem[];
    coupon: string | null;
};

export type CartItemDetails = CartItem & {
    name: string;
    image: string;
    editionName: string;
    network: string;
    unitPrice: string;
    subtotal: string;
    availableQuantity: number;
    isAvailable: boolean;
};

export type CartSummary = {
    subtotal: string;
    discount: string;
    networkFee: string;
    total: string;
};

export type CartResponse = {
    items: CartItemDetails[];
    coupon: string | null;
    summary: CartSummary;
    totalQuantity: number;
};

export type AddCartItemRequest = {
    nftId: string;
    editionId: string;
    quantity: number;
};

export type UpdateCartItemRequest = {
    quantity: number;
};

export type ApplyCouponRequest = {
    code: string;
};