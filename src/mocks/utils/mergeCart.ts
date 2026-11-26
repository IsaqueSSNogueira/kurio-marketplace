import {
    getCart,
    saveCart,
    clearCart
} from "@/mocks/db/cart";

export const mergeGuestCart = (userId: string) => {

    const guestCart = getCart("guest");
    const userCart = getCart(userId);

    for (const guestItem of guestCart.items) {

        const existingItem = userCart.items.find(
            item =>
                item.nftId === guestItem.nftId &&
                item.editionId === guestItem.editionId
        );

        if (existingItem) {

            existingItem.quantity += guestItem.quantity;

        } else {

            userCart.items.push({ ...guestItem });

        }

    }

    if (!userCart.coupon) {
        userCart.coupon = guestCart.coupon;
    }

    saveCart(userId, userCart);

    clearCart("guest");

};