import { useState } from "react";
import type { FormEvent } from "react";

import { Link } from "@tanstack/react-router";

import type { CartSummary as CartSummaryData } from "@/types/cart.types";

type CartSummaryProps = {
    summary: CartSummaryData;
    coupon: string | null;
    disabled: boolean;
    canCheckout: boolean;
    isCheckingOut: boolean;
    onApplyCoupon: (code: string) => void;
    onRemoveCoupon: () => void;
    onCheckout: () => void;
};

export const CartSummary = ({
    summary,
    coupon,
    disabled,
    canCheckout,
    isCheckingOut,
    onApplyCoupon,
    onRemoveCoupon,
    onCheckout
}: CartSummaryProps) => {

    const [code, setCode] = useState("");

    const handleCoupon = (event: FormEvent<HTMLFormElement>) => {

        event.preventDefault();

        if (!code.trim() || disabled) return;

        onApplyCoupon(code.trim());

    };

    return (
        <aside className="
            w-full min-w-0 rounded-[24px]
            bg-[#251711] p-5 sm:p-6
            lg:rounded-none lg:bg-transparent lg:p-0
        ">

            <h2 className="
                mb-6 hidden border-b
                border-[#38271E] pb-2
                font-bold lg:block
            ">
                Resumo da carteira
            </h2>

            {/* Cupom */}
            <form
                onSubmit={handleCoupon}
                className="mb-6 space-y-3"
            >

                <label
                    htmlFor="coupon-code"
                    className="sr-only lg:not-sr-only lg:block lg:text-xs lg:font-semibold"
                >
                    Código promocional
                </label>

                <div className="
                    flex min-w-0 overflow-hidden
                    rounded-full border border-[#654532]
                    focus-within:border-[#D88B4C]
                    lg:rounded-sm
                ">

                    <input
                        id="coupon-code"
                        aria-label="Código promocional"
                        type="text"
                        value={code}
                        disabled={disabled}
                        onChange={event => setCode(event.target.value)}
                        placeholder="Digite o código promocional..."
                        className="
                            min-h-11 min-w-0 flex-1
                            bg-transparent px-3 py-3
                            text-xs text-[#F5F0EC]
                            placeholder:text-[#B18D72]
                            focus:outline-none
                        "
                    />

                    <button
                        type="submit"
                        disabled={disabled || !code.trim()}
                        className="
                            shrink-0 cursor-pointer
                            bg-[#D88B4C] px-4
                            text-xs font-bold text-[#17100C]
                            hover:bg-[#E99A4B]
                            focus-visible:outline-2
                            focus-visible:-outline-offset-4
                            focus-visible:outline-[#17100C]
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                            sm:text-sm
                        "
                    >
                        Aplicar
                    </button>

                </div>

                {coupon && (

                    <div className="
                        flex flex-wrap items-center
                        justify-between gap-2
                        text-xs text-[#D88B4C]
                    ">

                        <span role="status">
                            Cupom aplicado: {coupon}
                        </span>

                        <button
                            type="button"
                            disabled={disabled}
                            onClick={onRemoveCoupon}
                            className="
                                cursor-pointer underline
                                disabled:opacity-50
                            "
                        >
                            Remover
                        </button>

                    </div>

                )}

            </form>

            {/* Valores */}
            <dl className="space-y-4 text-sm lg:space-y-3">

                <div className="flex justify-between gap-3">

                    <dt className="text-[#C7AA8B]">
                        Subtotal
                    </dt>

                    <dd className="text-right wrap-break-word">
                        {summary.subtotal} ETH
                    </dd>

                </div>

                <div className="flex justify-between gap-3">

                    <dt className="text-[#C7AA8B]">
                        Desconto do lançamento
                    </dt>

                    <dd className="text-right wrap-break-word">
                        (-) {summary.discount}
                    </dd>

                </div>

                <div className="flex justify-between gap-3">

                    <dt className="text-[#C7AA8B]">
                        Taxa de rede
                    </dt>

                    <dd className="text-right wrap-break-word">

                        {summary.networkFee} ETH

                        <span className="
                            mt-1 block text-xs
                            text-[#D88B4C]
                        ">
                            Taxa estimada
                        </span>

                    </dd>

                </div>

                <div className="
                    flex justify-between gap-3
                    border-t border-[#654532]
                    pt-4 text-base font-bold
                    lg:border-0 lg:pt-3
                ">

                    <dt>Total</dt>

                    <dd className="
                        text-right text-[#D88B4C]
                        wrap-break-word
                    ">
                        {summary.total} ETH
                    </dd>

                </div>

            </dl>

            {/* Checkout */}
            <button
                type="button"
                disabled={
                    disabled ||
                    !canCheckout ||
                    isCheckingOut
                }
                onClick={onCheckout}
                className="
                    mt-7 min-h-14 w-full cursor-pointer
                    rounded-full bg-[#D88B4C] px-4
                    text-sm font-bold text-[#17100C]
                    transition-colors hover:bg-[#E99A4B]
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[#D88B4C]
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    lg:min-h-10 lg:rounded-sm
                "
            >
                {isCheckingOut
                    ? "Validando carrinho..."
                    : "Conectar e finalizar"
                }
            </button>

            <Link
                to="/"
                hash="catalog"
                className="
                    mt-4 block text-center text-sm
                    text-[#D88B4C] hover:underline
                    lg:mt-3
                "
            >
                Continuar explorando
            </Link>

        </aside>
    );

};