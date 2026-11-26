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
            rounded-[28px] bg-[#251711] p-6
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
                className="mb-5 space-y-2"
            >

                <label
                    htmlFor="coupon-code"
                    className="hidden text-xs font-semibold lg:block"
                >
                    Código promocional
                </label>

                <div className="
                    flex overflow-hidden rounded-full
                    border border-[#654532]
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
                            min-w-0 flex-1 bg-transparent
                            px-3 py-3 text-xs text-[#F5F0EC]
                            placeholder:text-[#B18D72]
                            focus:outline-[#D88B4C]
                        "
                    />

                    <button
                        type="submit"
                        disabled={disabled || !code.trim()}
                        className="
                            cursor-pointer bg-[#D88B4C]
                            px-4 text-sm font-bold text-[#17100C]
                            hover:bg-[#E99A4B]
                            disabled:opacity-50
                        "
                    >
                        Aplicar
                    </button>

                </div>

                {coupon && (

                    <div className="
                        flex items-center justify-between
                        text-xs text-[#D88B4C]
                    ">

                        <span role="status">
                            Cupom aplicado: {coupon}
                        </span>

                        <button
                            type="button"
                            disabled={disabled}
                            onClick={onRemoveCoupon}
                            className="cursor-pointer underline"
                        >
                            Remover
                        </button>

                    </div>

                )}

            </form>


            {/* Valores */}
            <dl className="space-y-3 text-sm">

                <div className="flex justify-between gap-3">

                    <dt>Subtotal</dt>

                    <dd className="text-right">
                        {summary.subtotal} ETH
                    </dd>

                </div>

                <div className="flex justify-between gap-3">

                    <dt>Desconto do lançamento</dt>

                    <dd className="text-right">
                        (-) {summary.discount}
                    </dd>

                </div>

                <div className="flex justify-between gap-3">

                    <dt>Taxa de rede</dt>

                    <dd className="text-right">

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
                    pt-3 text-base font-bold
                ">

                    <dt>Total</dt>

                    <dd className="text-right text-[#D88B4C]">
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
                    hover:bg-[#E99A4B]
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
                    mt-3 block text-center text-sm
                    text-[#D88B4C] hover:underline
                "
            >
                Continuar explorando
            </Link>

        </aside>
    );

};