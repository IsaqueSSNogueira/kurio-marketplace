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
import { useCartChanges } from "@/hooks/useCartChanges";

import { getToken } from "@/services/token";
import { getAuthError } from "@/services/authError";


export const CartPage = () => {

    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const { user } = useAuth();

    const {
        cart,
        items,
        summary,
        coupon,
        isReady,
        isLoading,
        isError,
        isUpdating,
        updateItem,
        removeItem,
        applyCoupon,
        removeCoupon,
        quote
    } = useCart();


    // Monitoramento de alterações de preço e estoque
    const {
        notice: realtimeNotice,
        dismissNotice
    } = useCartChanges(

        items,

        user ? `${user.id}:${getToken()}` : "guest",

        isReady &&
        cart.isSuccess &&
        !isLoading &&
        !isError

    );


    const isBusy =
        isUpdating ||
        quote.isPending;


    const hasUnavailableItems = items.some(
        item => !item.isAvailable
    );


    const canCheckout =
        isReady &&
        cart.isSuccess &&
        !cart.isFetching &&
        !isBusy &&
        !hasUnavailableItems &&
        items.length > 0;


    // Centraliza o tratamento das operações do carrinho
    const executeAction = async (
        action: () => Promise<unknown>
    ) => {

        if (isBusy || !isReady) return;

        setError("");

        try {

            await action();

        } catch (error) {

            setError(getAuthError(error));

        }

    };


    // Atualizar quantidade
    const handleQuantityChange = (
        nftId: string,
        editionId: string,
        quantity: number
    ) => {

        void executeAction(() =>
            updateItem.mutateAsync({
                nftId,
                editionId,
                quantity
            })
        );

    };


    // Remover item
    const handleRemove = (
        nftId: string,
        editionId: string
    ) => {

        void executeAction(() =>
            removeItem.mutateAsync({
                nftId,
                editionId
            })
        );

    };


    // Avançar para pagamento
    const handleCheckout = async () => {

        if (!canCheckout) return;

        setError("");

        if (!user) {

            setIsAuthOpen(true);

            return;

        }

        try {

            await quote.mutateAsync();

            dismissNotice();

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

                <Header
                    onLogin={() => setIsAuthOpen(true)}
                />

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

                    <Link
                        to="/"
                        className="hover:text-[#D88B4C]"
                    >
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

                    <span aria-current="page">
                        Carrinho
                    </span>

                </nav>


                <h1 className="sr-only hidden md:block">
                    Carrinho de NFTs
                </h1>


                {/* Erros das operações */}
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


                {/* Alterações recebidas em tempo real */}
                {realtimeNotice && isReady && items.length > 0 && (

                    <div className="
                        mb-5 flex flex-wrap
                        items-center justify-between gap-4
                        rounded border border-[#D88B4C]/40
                        bg-[#D88B4C]/10 p-4
                        text-sm text-[#D88B4C]
                    ">

                        <p role="status">
                            {realtimeNotice}
                        </p>

                        <button
                            type="button"
                            onClick={dismissNotice}
                            className="
                                cursor-pointer underline
                                hover:text-[#F5F0EC]
                            "
                        >
                            Entendi
                        </button>

                    </div>

                )}


                {/* Sincronização em segundo plano */}
                {isReady &&
                    cart.isFetching &&
                    !isLoading &&
                    !isError && (

                        <p
                            role="status"
                            className="mb-4 text-xs text-[#C7AA8B]"
                        >
                            Atualizando carrinho...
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

                ) : isLoading || !isReady ? (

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

                            {/* Disponibilidade dos itens */}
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


                        {/* Resumo do pedido */}
                        <CartSummary
                            summary={summary}
                            coupon={coupon}
                            disabled={isBusy}
                            canCheckout={canCheckout}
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


                {/* Recomendações */}
                <CartRecommendations />

            </main>


            <AuthModal
                isOpen={isAuthOpen}
                onClose={() => setIsAuthOpen(false)}
            />

        </div>

    );

};