import { useEffect, useRef, useState } from "react";

import type { CartItemDetails } from "@/types/cart.types";

type CartSnapshot = {
    owner: string;
    items: CartItemDetails[];
};

export const useCartChanges = (
    items: CartItemDetails[],
    owner: string,
    isReady: boolean
) => {

    const previous = useRef<CartSnapshot | null>(null);

    const [feedback, setFeedback] = useState({
        owner: "",
        message: ""
    });

    useEffect(() => {

        if (!isReady) return;

        const snapshot = previous.current;

        previous.current = {
            owner,
            items
        };

        if (!snapshot || snapshot.owner !== owner) {
            return;
        }

        const changedItems = items.filter(item => {

            const oldItem = snapshot.items.find(
                old =>
                    old.nftId === item.nftId &&
                    old.editionId === item.editionId
            );

            if (!oldItem) return false;

            return (
                oldItem.unitPrice !== item.unitPrice ||
                oldItem.availableQuantity !== item.availableQuantity
            );

        });

        if (changedItems.length) {

            setFeedback({
                owner,
                message:
                    "O preço ou estoque de alguns NFTs foi atualizado. Revise seu carrinho antes de continuar."
            });

        }

    }, [items, owner, isReady]);

    return {

        notice: feedback.owner === owner
            ? feedback.message
            : "",

        dismissNotice: () => setFeedback({
            owner,
            message: ""
        })

    };

};
