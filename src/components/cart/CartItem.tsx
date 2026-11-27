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
    flex size-8 shrink-0 cursor-pointer
    items-center justify-center rounded-full
    bg-[#D88B4C] text-[#17100C]
    transition-colors hover:bg-[#E99A4B]
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-[#D88B4C]
    disabled:cursor-not-allowed disabled:opacity-30
    md:size-6
`;

export const CartItem = ({
    item,
    disabled,
    onQuantityChange,
    onRemove
}: CartItemProps) => {

    return (
        <article className="
            grid min-w-0 grid-cols-[minmax(0,1fr)_auto]
            items-center gap-x-3 gap-y-4
            rounded-xl bg-[#251711] p-4
            md:grid-cols-[2.3fr_1fr_1fr_1fr_auto]
            md:gap-3 md:rounded-none md:p-0 md:pr-4
        ">

            {/* NFT */}
            <div className="
                col-span-2 flex min-w-0
                items-center gap-4
                md:col-span-1 md:gap-3
            ">

                <Link
                    to="/nft/$nftId"
                    params={{ nftId: item.nftId }}
                    className="shrink-0"
                >

                    {item.image && (

                        <img
                            src={item.image}
                            alt={item.name}
                            width={96}
                            height={96}
                            className="
                                size-24 rounded-lg object-cover
                                md:size-[70px] md:rounded-md
                            "
                        />

                    )}

                </Link>

                <div className="min-w-0 space-y-1">

                    <h3 className="
                        text-sm font-bold text-[#F5F0EC]
                        wrap-break-word
                    ">
                        {item.name}
                    </h3>

                    <p className="text-xs text-[#C7AA8B]">
                        Edição: {item.editionName}
                    </p>

                    <p className="
                        hidden text-xs text-[#B18D72]
                        md:block
                    ">
                        ID: {item.nftId}
                    </p>

                    <p className="
                        pt-1 text-base font-bold
                        text-[#D88B4C] wrap-break-word
                        md:hidden
                    ">
                        {item.subtotal} ETH
                    </p>

                    {!item.isAvailable && (

                        <p className="text-xs text-red-300">
                            Estoque insuficiente
                        </p>

                    )}

                </div>

            </div>

            {/* Preço unitário */}
            <p className="
                hidden text-sm font-semibold
                text-[#C7AA8B] wrap-break-word
                md:block
            ">
                {item.unitPrice} ETH
            </p>

            {/* Quantidade */}
            <div className="
                flex min-w-0 items-center
                justify-start gap-3
                md:justify-center md:gap-2
            ">

                <span className="
                    mr-1 text-xs text-[#C7AA8B]
                    md:hidden
                ">
                    Edições
                </span>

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
                text-[#D88B4C] wrap-break-word
                md:block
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
                    col-start-2 flex size-10
                    cursor-pointer items-center
                    justify-center justify-self-end
                    rounded-lg text-[#B18D72]
                    transition-colors
                    hover:text-[#D88B4C]
                    focus-visible:outline-2
                    focus-visible:outline-[#D88B4C]
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    md:col-start-auto md:size-[19px]
                "
            >
                <Trash2 size={19} strokeWidth={1.5} />
            </button>

        </article>
    );

};