import { CartItem } from "./CartItem";

import type { CartItemDetails } from "@/types/cart.types";

type CartItemsProps = {
    items: CartItemDetails[];
    disabled: boolean;
    onQuantityChange: (
        nftId: string,
        editionId: string,
        quantity: number
    ) => void;
    onRemove: (
        nftId: string,
        editionId: string
    ) => void;
};

export const CartItems = ({
    items,
    disabled,
    onQuantityChange,
    onRemove
}: CartItemsProps) => {

    return (
        <section
            aria-label="Produtos do carrinho"
            className="min-w-0"
        >

            <div className="
                mb-3 hidden
                grid-cols-[2.3fr_1fr_1fr_1fr_auto]
                items-center gap-3 border-b
                border-[#38271E] pb-2 pr-4
                text-sm md:grid
            ">

                <span>NFTs</span>
                <span>Preço</span>
                <span className="text-center">Edições</span>
                <span>Total</span>

                <span className="w-[19px]" />

            </div>

            <div className="space-y-4 md:space-y-3">

                {items.map(item => (

                    <CartItem
                        key={`${item.nftId}-${item.editionId}`}
                        item={item}
                        disabled={disabled}
                        onQuantityChange={quantity =>
                            onQuantityChange(
                                item.nftId,
                                item.editionId,
                                quantity
                            )
                        }
                        onRemove={() =>
                            onRemove(
                                item.nftId,
                                item.editionId
                            )
                        }
                    />

                ))}

            </div>

        </section>
    );

};