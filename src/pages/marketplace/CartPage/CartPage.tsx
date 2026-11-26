import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, ShoppingCart } from "lucide-react";

import { Header } from "@/components/layout/Header";
import { AuthModal } from "@/components/auth/AuthModal";

import { CartItems } from "@/components/cart/CartItems";
import { CartSummary } from "@/components/cart/CartSummary";
import { CartRecommendations } from "@/components/cart/CartRecommendations";

import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";

import { getAuthError } from "@/services/authError";

export const CartPage = () => {

    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const navigate = useNavigate();
    const { user } = useAuth();

    const {
        cart,
        items,
        summary,
        coupon,
        isLoading,
        isError,
        isUpdating,
        updateItem,
        removeItem,
        applyCoupon,
        removeCoupon,
        quote
    } = useCart();

    const isBusy = isUpdating || quote.isPending;

    const hasUnavailableItems = items.some(
        item => !item.isAvailable
    );


    // Centraliza o tratamento das operações do carrinho
    const executeAction = async (
        action: () => Promise<unknown>
    ) => {

        setError("");
        setNotice("");

        try {

            await action();

        } catch (error) {

            setError(getAuthError(error));

        }

    };


    const handleQuantityChange = (
        nftId: string,
        editionId: string,
        quantity: number
    ) => {

        if (isBusy) return;

        void executeAction(() =>
            updateItem.mutateAsync({
                nftId,
                editionId,
                quantity
            })
        );

    };


    const handleRemove = (
        nftId: string,
        editionId: string
    ) => {

        if (isBusy) return;

        void executeAction(() =>
            removeItem.mutateAsync({
                nftId,
                editionId
            })
        );

    };


    const handleCheckout = async () => {

        setError("");
        setNotice("");
    
        if (!user) {
    
            setIsAuthOpen(true);
    
            return;
    
        }
    
        try {
    
            await quote.mutateAsync();
    
            await navigate({
                to: "/checkout"
            });
    
        } catch (error) {
    
            setError(getAuthError(error));
    
        }
    
    };


    return (
        <div className="
            min-h-screen w-full bg-[#120D0A]
            px-4 py-2 font-mono text-[#F5F0EC]
            sm:px-8 lg:px-16 xl:px-[120px]
        ">

            {/* Header desktop */}
            <div className="hidden md:block">

                <Header onLogin={() => setIsAuthOpen(true)} />

            </div>


            {/* Header mobile */}
            <div className="
                relative flex min-h-20
                items-center justify-center md:hidden
            ">

                <Link
                    to="/"
                    hash="catalog"
                    aria-label="Voltar ao catálogo"
                    className="
                        absolute left-0 flex h-9 w-9
                        items-center justify-center
                        rounded-full bg-[#38271E]
                        text-[#C7AA8B]
                    "
                >
                    <ChevronLeft size={22} />
                </Link>

                <h1 className="text-lg font-bold">
                    Carrinho de NFTs
                </h1>

            </div>


            <main className="mx-auto max-w-[1440px] pb-14 md:py-8">

                {/* Breadcrumb */}
                <nav
                    aria-label="Localização"
                    className="
                        mb-3 hidden items-center gap-2
                        text-sm font-semibold md:flex
                    "
                >

                    <Link to="/" className="hover:text-[#D88B4C]">
                        Início
                    </Link>

                    <span>/</span>

                    <Link
                        to="/"
                        hash="catalog"
                        className="hover:text-[#D88B4C]"
                    >
                        Mercado
                    </Link>

                    <span>/</span>

                    <span aria-current="page">Carrinho</span>

                </nav>

                <h1 className="sr-only hidden md:block">
                    Carrinho de NFTs
                </h1>


                {/* Feedback */}
                {error && (

                    <p
                        role="alert"
                        className="
                            mb-5 rounded border border-red-400/30
                            bg-red-400/10 p-3 text-sm text-red-300
                        "
                    >
                        {error}
                    </p>

                )}

                {notice && (

                    <p
                        role="status"
                        className="
                            mb-5 rounded border border-[#D88B4C]/30
                            p-3 text-sm text-[#D88B4C]
                        "
                    >
                        {notice}
                    </p>

                )}


                {/* Estados do carrinho */}
                {isError ? (

                    <div className="py-20 text-center">

                        <p role="alert">
                            Não foi possível carregar seu carrinho.
                        </p>

                        <button
                            type="button"
                            onClick={() => void cart.refetch()}
                            className="
                                mt-4 cursor-pointer
                                text-[#D88B4C] underline
                            "
                        >
                            Tentar novamente
                        </button>

                    </div>

                ) : isLoading ? (

                    <div
                        role="status"
                        aria-label="Carregando carrinho"
                        className="
                            grid gap-8
                            lg:grid-cols-[minmax(0,2.35fr)_minmax(0,1fr)]
                        "
                    >

                        <div className="space-y-4">

                            {Array.from({ length: 3 }, (_, index) => (

                                <div
                                    key={index}
                                    className="
                                        h-24 animate-pulse rounded-xl
                                        bg-[#251711]
                                        motion-reduce:animate-none
                                    "
                                />

                            ))}

                        </div>

                        <div className="
                            h-72 animate-pulse rounded-xl
                            bg-[#251711] motion-reduce:animate-none
                        " />

                    </div>

                ) : items.length === 0 ? (

                    <div className="
                        flex flex-col items-center
                        gap-4 py-24 text-center
                    ">

                        <ShoppingCart
                            size={48}
                            strokeWidth={1.3}
                            className="text-[#D88B4C]"
                        />

                        <h2 className="text-lg font-bold">
                            Seu carrinho está vazio
                        </h2>

                        <p className="text-sm text-[#C7AA8B]">
                            Explore o mercado e descubra novos NFTs.
                        </p>

                        <Link
                            to="/"
                            hash="catalog"
                            className="
                                mt-3 rounded-lg bg-[#D88B4C]
                                px-6 py-3 text-sm font-bold
                                text-[#17100C]
                            "
                        >
                            Explorar NFTs
                        </Link>

                    </div>

                ) : summary ? (

                    <div className="
                        grid items-start gap-8
                        lg:grid-cols-[minmax(0,2.35fr)_minmax(0,1fr)]
                        xl:gap-16
                    ">

                        <div className="min-w-0">

                            {hasUnavailableItems && (

                                <p
                                    role="alert"
                                    className="
                                        mb-4 rounded bg-red-400/10
                                        p-3 text-xs text-red-300
                                    "
                                >
                                    Alguns NFTs não possuem estoque
                                    suficiente. Atualize as quantidades
                                    antes de continuar.
                                </p>

                            )}

                            <CartItems
                                items={items}
                                disabled={isBusy}
                                onQuantityChange={handleQuantityChange}
                                onRemove={handleRemove}
                            />

                        </div>

                        <CartSummary
                            summary={summary}
                            coupon={coupon}
                            disabled={isBusy}
                            canCheckout={!hasUnavailableItems}
                            isCheckingOut={quote.isPending}
                            onApplyCoupon={code => {

                                void executeAction(() =>
                                    applyCoupon.mutateAsync(code)
                                );

                            }}
                            onRemoveCoupon={() => {

                                void executeAction(() =>
                                    removeCoupon.mutateAsync()
                                );

                            }}
                            onCheckout={handleCheckout}
                        />

                    </div>

                ) : null}


                <CartRecommendations />

            </main>


            <AuthModal
                isOpen={isAuthOpen}
                onClose={() => setIsAuthOpen(false)}
            />

        </div>
    );

};