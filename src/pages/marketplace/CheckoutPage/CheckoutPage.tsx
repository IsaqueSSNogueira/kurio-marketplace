import {
    useState,
    useEffect,
    useRef
} from "react";

import type { FormEvent } from "react";

import { Link, useNavigate } from "@tanstack/react-router";

import { ArrowLeft } from "lucide-react";

import { Header } from "@/components/layout/Header";
import { AuthModal } from "@/components/auth/AuthModal";

import { CollectorForm } from "@/components/checkout/CollectorForm";
import { WalletSelector } from "@/components/checkout/WalletSelector";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { PaymentStatus } from "@/components/checkout/PaymentStatus";

import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";
import { useWallets } from "@/hooks/useWallets";
import { useOrders } from "@/hooks/useOrders";
import { useCart } from "@/hooks/useCart";
import { hasCheckoutChanged } from "@/utils/checkoutValidation";

import { getAuthError } from "@/services/authError";

import {
    getCheckoutAttempt,
    clearCheckoutAttempt
} from "@/services/checkoutAttempt";

import { isAxiosError } from "axios";

import type {
    CollectorDetails,
    CheckoutQuote
} from "@/types/order.types";


export const CheckoutPage = () => {

    const { user, isLoading: isAuthLoading } = useAuth();

    const { profile } = useProfile();

    const navigate = useNavigate();

    const {
        cart,
        isReady: isCartReady
    } = useCart();

    const {
        wallets,
        isLoading: isWalletsLoading
    } = useWallets();


    const [isAuthOpen, setIsAuthOpen] = useState(false);

    const [orderId, setOrderId] = useState("");

    const [checkoutQuote, setCheckoutQuote] =
        useState<CheckoutQuote | null>(null);

    const [selectedWallet, setSelectedWallet] = useState("");

    const [error, setError] = useState("");

    const [notice, setNotice] = useState("");

    const [hasAttempt, setHasAttempt] = useState(false);

    const purchaseLock = useRef(false);


    const [collector, setCollector] =
        useState<CollectorDetails>({

            displayName: "",
            email: "",
            observation: ""

        });


    const {
        quote,
        createOrder,
        recoverOrder,
        order,
        orderQuery,
        isPurchasing
    } = useOrders(orderId);


    const requestQuote = quote.mutateAsync;

    const isQuoteStale = Boolean(

        user &&
        checkoutQuote &&
        checkoutQuote.userId === user.id &&
        isCartReady &&
        cart.data &&
        hasCheckoutChanged(checkoutQuote, cart.data)
    
    );
    
    const isCartVerified =
        isCartReady &&
        cart.isSuccess &&
        !cart.isFetching;

    // Redirecionar após confirmação do pedido
    useEffect(() => {

        if (
            !user ||
            !order ||
            order.userId !== user.id ||
            order.status !== "confirmed"
        ) return;


        void navigate({

            to: "/confirmation/$orderId",

            params: {
                orderId: order.id
            },

            replace: true

        });

    }, [order, user, navigate]);


    // Inicializar checkout
    useEffect(() => {

        if (!user) return;

        let active = true;

        setCheckoutQuote(null);
        setSelectedWallet("");
        setOrderId("");
        setError("");
        setNotice("");


        const attempt = getCheckoutAttempt(user.id);

        setHasAttempt(Boolean(attempt));


        if (attempt) {

            if (attempt.orderId) {

                setOrderId(attempt.orderId);

            }

            return;

        }


        requestQuote()

            .then(data => {

                if (active) setCheckoutQuote(data);

            })

            .catch(error => {

                if (active) setError(getAuthError(error));

            });


        return () => {

            active = false;

        };

    }, [user?.id, requestQuote]);


    // Preencher dados do usuário
    useEffect(() => {

        setCollector({

            displayName:
                profile?.displayName ??
                user?.username ??
                "",

            email: user?.email ?? "",

            observation: ""

        });

    }, [user?.id]);


    useEffect(() => {

        if (!profile) return;

        setCollector(current => ({

            ...current,

            displayName: profile.displayName,

            email: profile.email

        }));

    }, [
        profile?.userId,
        profile?.displayName,
        profile?.email
    ]);


    // Identificar redes presentes na cotação
    const networks = [

        ...new Set(
            checkoutQuote?.items.map(
                item => item.network
            ) ?? []
        )

    ];


    const compatibleWallets = wallets.filter(

        wallet =>

            networks.length > 0 &&

            networks.every(
                network => network === wallet.network
            )

    );


    // Selecionar carteira compatível automaticamente
    useEffect(() => {

        if (!checkoutQuote) return;


        const compatible = wallets.filter(

            wallet => checkoutQuote.items.every(

                item => item.network === wallet.network

            )

        );


        setSelectedWallet(current => {

            if (
                compatible.some(
                    wallet => wallet.id === current
                )
            ) {

                return current;

            }


            return (

                compatible.find(
                    wallet => wallet.isPrimary
                )?.id ??

                compatible[0]?.id ??

                ""

            );

        });

    }, [wallets, checkoutQuote]);


    // Atualizar cotação
    const refreshQuote = async () => {

        setError("");
        setCheckoutQuote(null);

        try {

            const data = await quote.mutateAsync();

            if (data.userId === user?.id) {

                setCheckoutQuote(data);

            }

        } catch (error) {

            setError(getAuthError(error));

        }

    };


    // Recuperar pedido anterior
    const handleRecovery = async () => {

        if (!user || purchaseLock.current) return;

        purchaseLock.current = true;

        setError("");


        try {

            const recovered = await recoverOrder.mutateAsync();

            setOrderId(recovered.id);

        } catch (error) {

            setError(getAuthError(error));

        } finally {

            purchaseLock.current = false;

        }

    };


    // Confirmar compra
    const handlePurchase = async (
        event: FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();


        if (
            !user ||
            !checkoutQuote ||
            !selectedWallet ||
            isQuoteStale ||
            !isCartVerified ||
            checkoutQuote.userId !== user.id ||
            !compatibleWallets.some(
                wallet => wallet.id === selectedWallet
            ) ||
            purchaseLock.current ||
            isPurchasing ||
            hasAttempt
        ) return;


        purchaseLock.current = true;

        setError("");
        setNotice("");


        try {

            const result = await createOrder.mutateAsync({

                quoteId: checkoutQuote.id,

                walletId: selectedWallet,

                collector

            });


            setHasAttempt(true);

            setOrderId(result.id);

        } catch (error) {

            const status = isAxiosError(error)
                ? error.response?.status
                : undefined;


            const response = isAxiosError(error)
                ? error.response?.data
                : undefined;


            // Recuperar pedido pendente existente
            if (
                status === 409 &&
                typeof response?.orderId === "string"
            ) {

                clearCheckoutAttempt(user.id);

                setOrderId(response.orderId);

                return;

            }


            // Rejeição definitiva da API
            if (
                status &&
                [400, 401, 403, 404, 409, 422].includes(status)
            ) {

                clearCheckoutAttempt(user.id);

                setHasAttempt(false);

                if (status === 409) {

                    await refreshQuote();

                    setNotice(
                        "Revise os valores atualizados e confirme novamente."
                    );

                }

            } else {

                // Falha de conexão ou resposta desconhecida
                setHasAttempt(
                    Boolean(getCheckoutAttempt(user.id))
                );

            }


            setError(getAuthError(error));

        } finally {

            purchaseLock.current = false;

        }

    };


    // Nova tentativa após pagamento recusado
    const handleRetry = async () => {

        if (!user) return;

        clearCheckoutAttempt(user.id);

        setHasAttempt(false);

        setOrderId("");

        setNotice("");

        await refreshQuote();

    };


    const canPurchase =

    Boolean(checkoutQuote) &&

    checkoutQuote?.userId === user?.id &&

    compatibleWallets.some(
        wallet => wallet.id === selectedWallet
    ) &&

    isCartVerified &&

    !isQuoteStale &&

    !isPurchasing &&

    !quote.isPending &&

    !hasAttempt;


    return (

        <div className="min-h-screen w-full bg-[#120D0A] px-4 py-2 font-mono text-[#F5F0EC] sm:px-8 lg:px-16 xl:px-[120px]">

            <Header
                onLogin={() => setIsAuthOpen(true)}
            />


            <main className="pb-16 pt-6">

                {/* Navegação */}

                <nav
                    aria-label="Localização"
                    className="mb-7 flex flex-wrap items-center gap-2 text-xs text-[#B18D72]"
                >

                    <Link
                        to="/"
                        className="hover:text-[#D88B4C]"
                    >
                        Início
                    </Link>

                    <span>/</span>

                    <Link
                        to="/cart"
                        className="hover:text-[#D88B4C]"
                    >
                        Carrinho
                    </Link>

                    <span>/</span>

                    <span className="text-[#D88B4C]">
                        Pagamento
                    </span>

                </nav>


                <div className="mb-8 flex items-center gap-4">

                    <Link
                        to="/cart"
                        aria-label="Voltar ao carrinho"
                        className="rounded-full border border-[#654532] p-2 hover:border-[#D88B4C]"
                    >

                        <ArrowLeft size={20} />

                    </Link>


                    <h1 className="text-xl font-bold sm:text-2xl">
                        Pagamento
                    </h1>

                </div>


                {/* Mensagens */}

                {error && (

                    <div
                        role="alert"
                        className="mb-5 rounded-md border border-red-900 bg-red-950/30 p-4 text-sm text-red-300"
                    >

                        {error}

                    </div>

                )}


                {notice && (

                    <div
                        role="status"
                        className="mb-5 rounded-md border border-[#654532] p-4 text-sm text-[#D88B4C]"
                    >

                        {notice}

                    </div>

                )}


                {/* Autenticação */}

                {isAuthLoading && (

                    <p role="status">
                        Verificando sessão...
                    </p>

                )}


                {!isAuthLoading && !user && (

                    <section className="mx-auto max-w-lg rounded-lg bg-[#251711] p-8 text-center">

                        <h2 className="mb-3 font-bold">
                            Entre em sua conta
                        </h2>

                        <p className="mb-6 text-sm text-[#B18D72]">

                            Você precisa estar autenticado
                            para finalizar sua compra.

                        </p>

                        <button
                            type="button"
                            onClick={() => setIsAuthOpen(true)}
                            className="cursor-pointer rounded-md bg-[#D88B4C] px-6 py-3 font-bold text-[#17100C]"
                        >
                            Entrar
                        </button>

                    </section>

                )}


                {/* Pedido em processamento */}

                {user && orderId && (

                    <>

                        {orderQuery.isPending && (

                            <p
                                role="status"
                                className="text-center"
                            >
                                Consultando pedido...
                            </p>

                        )}


                        {orderQuery.isError && (

                            <div className="text-center">

                                <p role="alert">
                                    Não foi possível consultar o pedido.
                                </p>

                                <button
                                    onClick={() => orderQuery.refetch()}
                                    className="mt-4 cursor-pointer text-[#D88B4C]"
                                >
                                    Consultar novamente
                                </button>

                            </div>

                        )}


                        {order && order.userId === user.id && (

                            <PaymentStatus
                                order={order}
                                onContinue={handleRetry}
                            />

                        )}

                    </>

                )}


                {/* Recuperar tentativa interrompida */}

                {user && !orderId && hasAttempt && (

                    <section className="mx-auto max-w-lg rounded-lg bg-[#251711] p-8 text-center">

                        <h2 className="mb-4 font-bold">
                            Pagamento interrompido
                        </h2>

                        <p className="mb-6 text-sm text-[#B18D72]">

                            Consulte sua tentativa anterior antes
                            de realizar uma nova compra.

                        </p>

                        <button
                            type="button"
                            disabled={isPurchasing}
                            onClick={handleRecovery}
                            className="cursor-pointer rounded-md bg-[#D88B4C] px-6 py-3 text-sm font-bold text-[#17100C] disabled:opacity-50"
                        >

                            {isPurchasing
                                ? "Recuperando..."
                                : "Recuperar pagamento"}

                        </button>

                    </section>

                )}


                {/* Carregamento da cotação */}

                {user && !orderId && !hasAttempt && quote.isPending && (

                    <div
                        role="status"
                        aria-label="Carregando pagamento"
                        className="grid gap-7 lg:grid-cols-[1.5fr_1fr]"
                    >

                        <div className="h-96 animate-pulse rounded-lg bg-[#251711] motion-reduce:animate-none" />

                        <div className="h-80 animate-pulse rounded-lg bg-[#251711] motion-reduce:animate-none" />

                    </div>

                )}


                {user &&
                    !orderId &&
                    !hasAttempt &&
                    !checkoutQuote &&
                    !quote.isPending &&
                    error && (

                        <button
                            type="button"
                            onClick={refreshQuote}
                            className="cursor-pointer text-sm text-[#D88B4C]"
                        >
                            Atualizar cotação
                        </button>

                    )}

                {user &&
                    !orderId &&
                    !hasAttempt &&
                    !isPurchasing &&
                    isQuoteStale && (

                        <div
                            role="alert"
                            className="
                                mb-6 rounded-lg border border-[#D88B4C]/40
                                bg-[#D88B4C]/10 p-4
                                text-sm text-[#D88B4C]
                            "
                        >

                            <p className="mb-2 font-bold">
                                Sua cotação foi alterada
                            </p>

                            <p className="mb-4">
                                O preço ou a disponibilidade dos NFTs mudou.
                                Atualize sua cotação antes de confirmar a compra.
                            </p>

                            <button
                                type="button"
                                disabled={quote.isPending}
                                onClick={() => void refreshQuote()}
                                className="
                                    cursor-pointer rounded-md
                                    bg-[#D88B4C] px-4 py-2
                                    font-bold text-[#17100C]
                                    disabled:opacity-50
                                "
                            >
                                Atualizar cotação
                            </button>

                        </div>

                    )}
                {/* Formulário de pagamento */}

                {user &&
                    !orderId &&
                    !hasAttempt &&
                    checkoutQuote &&
                    checkoutQuote.userId === user.id && (

                        <form
                            onSubmit={handlePurchase}
                            className="grid items-start gap-7 lg:grid-cols-[1.5fr_1fr]"
                        >

                            <div className="flex min-w-0 flex-col gap-6">

                                <CollectorForm
                                    data={collector}
                                    onChange={setCollector}
                                    disabled={isPurchasing}
                                />


                                {isWalletsLoading ? (

                                    <p role="status">
                                        Carregando carteiras...
                                    </p>

                                ) : (

                                    <WalletSelector
                                        wallets={wallets}
                                        selectedId={selectedWallet}
                                        onChange={setSelectedWallet}
                                        networks={networks}
                                        disabled={isPurchasing}
                                    />

                                )}


                                {!compatibleWallets.length &&
                                    !isWalletsLoading && (

                                        <p className="text-sm text-[#D88B4C]">
                                            Você precisa de uma carteira
                                            compatível com a rede dos NFTs.
                                        </p>

                                    )}

                            </div>


                            <CheckoutSummary
                                quote={checkoutQuote}
                                disabled={!canPurchase}
                                isPurchasing={isPurchasing}
                            />

                        </form>

                    )}

            </main>


            <AuthModal
                isOpen={isAuthOpen}
                onClose={() => setIsAuthOpen(false)}
            />

        </div>

    );

};