import { Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";

import type { CartItemDetails } from "@/types/cart.types";

type CartItemProps = {
    item: CartItemDetails;
    disabled: boolean;
    onQuantityChange: (quantity: number) => void;
    onRemove: () => void;
};

const quantityButtonClass = `
    flex h-6 w-6 cursor-pointer items-center
    justify-center rounded-full bg-[#D88B4C]
    text-[#17100C] hover:bg-[#E99A4B]
    disabled:cursor-not-allowed disabled:opacity-30
`;

export const CartItem = ({
    item,
    disabled,
    onQuantityChange,
    onRemove
}: CartItemProps) => {

    return (
        <article className="
            grid grid-cols-[minmax(0,1fr)_auto]
            items-center gap-3 overflow-hidden
            rounded-xl bg-[#251711] p-3
            md:grid-cols-[2.3fr_1fr_1fr_1fr_auto]
            md:rounded-none md:p-0 md:pr-4
        ">

            {/* NFT */}
            <div className="flex min-w-0 items-center gap-3">

                <Link
                    to="/nft/$nftId"
                    params={{ nftId: item.nftId }}
                    className="shrink-0"
                >
                    {item.image && (
                        <img
                            src={item.image}
                            alt={item.name}
                            className="
                                h-20 w-20 rounded-lg
                                object-cover md:h-[70px]
                                md:w-[70px] md:rounded-md
                            "
                        />
                    )}
                </Link>

                <div className="min-w-0">

                    <h3 className="
                        text-sm font-bold text-[#F5F0EC]
                    ">
                        {item.name}
                    </h3>

                    <p className="
                        text-xs text-[#C7AA8B]
                    ">
                        Edição: {item.editionName}
                    </p>

                    <p className="
                        hidden text-xs text-[#B18D72]
                        md:block
                    ">
                        ID: {item.nftId}
                    </p>

                    <p className="
                        mt-2 font-bold text-[#D88B4C]
                        md:hidden
                    ">
                        {item.subtotal} ETH
                    </p>

                    {!item.isAvailable && (
                        <p className="mt-1 text-xs text-red-300">
                            Estoque insuficiente
                        </p>
                    )}

                </div>

            </div>


            {/* Preço unitário */}
            <p className="
                hidden text-sm font-semibold
                text-[#C7AA8B] md:block
            ">
                {item.unitPrice} ETH
            </p>


            {/* Quantidade */}
            <div className="flex items-center justify-center gap-2">

                <button
                    type="button"
                    aria-label={`Diminuir quantidade de ${item.name}`}
                    disabled={disabled || item.quantity <= 1}
                    onClick={() => onQuantityChange(item.quantity - 1)}
                    className={quantityButtonClass}
                >
                    <Minus size={14} />
                </button>

                <span
                    aria-live="polite"
                    className="min-w-4 text-center text-sm"
                >
                    {item.quantity}
                </span>

                <button
                    type="button"
                    aria-label={`Aumentar quantidade de ${item.name}`}
                    disabled={
                        disabled ||
                        item.quantity >= item.availableQuantity
                    }
                    onClick={() => onQuantityChange(item.quantity + 1)}
                    className={quantityButtonClass}
                >
                    <Plus size={14} />
                </button>

            </div>


            {/* Subtotal */}
            <p className="
                hidden text-sm font-bold
                text-[#D88B4C] md:block
            ">
                {item.subtotal} ETH
            </p>


            {/* Remover */}
            <button
                type="button"
                aria-label={`Remover ${item.name} do carrinho`}
                disabled={disabled}
                onClick={onRemove}
                className="
                    col-start-2 cursor-pointer justify-self-end
                    text-[#B18D72] hover:text-[#D88B4C]
                    disabled:opacity-50
                    md:col-start-auto
                "
            >
                <Trash2 size={19} strokeWidth={1.5} />
            </button>

        </article>
    );

};