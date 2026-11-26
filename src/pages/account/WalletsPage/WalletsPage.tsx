import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Plus, Wallet as WalletIcon } from "lucide-react";

import { AccountLayout } from "@/components/account/AccountLayout";
import { WalletForm } from "@/components/account/WalletForm";

import { useWallets } from "@/hooks/useWallets";
import { getAuthError } from "@/services/authError";

import type {
    Wallet,
    CreateWalletRequest
} from "@/types/wallet.types";

const WalletsContent = () => {

    const {
        wallets,
        primaryWallet,
        query,
        isLoading,
        isError,
        isUpdating,
        createWallet,
        updateWallet
    } = useWallets();

    const [isAdding, setIsAdding] = useState(false);

    const [editingWallet, setEditingWallet] =
        useState<Wallet | null>(null);

    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const secondaryWallets = wallets.filter(
        wallet => !wallet.isPrimary
    );

    const handleSave = async (
        data: CreateWalletRequest,
        walletId?: string
    ) => {

        setError("");
        setNotice("");

        try {

            if (walletId) {

                await updateWallet.mutateAsync({
                    walletId,
                    data
                });

            } else {

                await createWallet.mutateAsync(data);

            }

            setNotice("Carteira salva com sucesso.");

            setIsAdding(false);
            setEditingWallet(null);

        } catch (error) {

            setError(getAuthError(error));

        }

    };

    const handleAdd = () => {

        setError("");
        setNotice("");
        setEditingWallet(null);
        setIsAdding(true);

    };

    const handleEdit = (wallet: Wallet) => {

        setError("");
        setNotice("");
        setIsAdding(false);
        setEditingWallet(wallet);

    };

    if (isLoading) {

        return (
            <div
                role="status"
                aria-label="Carregando carteiras"
                className="h-80 animate-pulse rounded-md bg-[#251711] motion-reduce:animate-none"
            />
        );

    }

    if (isError) {

        return (

            <div role="alert">

                <p>Não foi possível carregar suas carteiras.</p>

                <button
                    onClick={() => query.refetch()}
                    className="mt-4 cursor-pointer text-[#D88B4C]"
                >
                    Tentar novamente
                </button>

            </div>

        );

    }

    return (

        <div className="space-y-10">

            {error && (

                <p
                    role="alert"
                    className="rounded-md border border-red-900 bg-red-950/30 p-4 text-sm text-red-300"
                >
                    {error}
                </p>

            )}

            {notice && (

                <p
                    role="status"
                    className="rounded-md border border-[#654532] p-4 text-sm text-[#D88B4C]"
                >
                    {notice}
                </p>

            )}


            {/* Carteira principal */}

            <section>

                <div className="mb-3 flex items-center justify-between gap-4">

                    <h1 className="text-xl font-bold">
                        Carteira principal
                    </h1>

                    {primaryWallet && (

                        <button
                            type="button"
                            disabled={isUpdating}
                            onClick={() => handleEdit(primaryWallet)}
                            className="cursor-pointer text-sm text-[#D88B4C]"
                        >
                            Editar
                        </button>

                    )}

                </div>

                <p className="mb-7 text-sm text-[#B18D72]">

                    Estas carteiras ficam disponíveis no pagamento
                    e para receber NFTs comprados.

                </p>

                {!primaryWallet ? (

                    <WalletForm
                        key="new-primary"
                        isPrimary
                        isPending={isUpdating}
                        onSave={data => handleSave(data)}
                    />

                ) : (

                    <WalletForm
                        key={`${primaryWallet.id}-${primaryWallet.address}-${primaryWallet.name}-${primaryWallet.network}-${primaryWallet.provider}-${primaryWallet.ens}`}
                        wallet={primaryWallet}
                        isPrimary
                        isPending={isUpdating}
                        onSave={data => handleSave(data, primaryWallet.id)}
                    />

                )}

            </section>


            {/* Carteiras secundárias */}

            <section className="border-t border-[#654532] pt-8">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                    <h2 className="text-xl font-bold">
                        Carteiras secundárias
                    </h2>

                    {primaryWallet && (

                        <button
                            type="button"
                            disabled={isUpdating}
                            onClick={handleAdd}
                            className="flex cursor-pointer items-center gap-2 text-sm text-[#D88B4C]"
                        >

                            <Plus size={17} />

                            Adicionar

                        </button>

                    )}

                </div>

                {!secondaryWallets.length && !isAdding && (

                    <p className="text-sm text-[#B18D72]">
                        Você ainda não adicionou uma carteira secundária.
                    </p>

                )}

                <div className="space-y-4">

                    {secondaryWallets.map(wallet => (

                        <article
                            key={wallet.id}
                            className="rounded-md border border-[#654532] bg-[#251711] p-4"
                        >

                            <div className="flex items-center gap-4">

                                <WalletIcon
                                    size={30}
                                    className="shrink-0 text-[#D88B4C]"
                                />

                                <div className="min-w-0 flex-1">

                                    <h3 className="font-bold">
                                        {wallet.name}
                                    </h3>

                                    <p className="mt-1 break-all text-xs text-[#B18D72]">
                                        {wallet.address}
                                    </p>

                                    <p className="mt-2 text-xs capitalize text-[#D88B4C]">
                                        {wallet.network}
                                    </p>

                                </div>

                                <button
                                    type="button"
                                    disabled={isUpdating}
                                    onClick={() => handleEdit(wallet)}
                                    className="cursor-pointer text-sm text-[#D88B4C]"
                                >
                                    Editar
                                </button>

                            </div>

                            {editingWallet?.id === wallet.id && (

                                <div className="mt-6 border-t border-[#654532] pt-6">

                                    <WalletForm
                                        key={wallet.id}
                                        wallet={wallet}
                                        isPending={isUpdating}
                                        onSave={data => handleSave(data, wallet.id)}
                                        onCancel={() => setEditingWallet(null)}
                                    />

                                </div>

                            )}

                        </article>

                    ))}

                </div>

                {isAdding && (

                    <div className="mt-6 rounded-md bg-[#251711] p-5">

                        <h3 className="mb-6 font-bold">
                            Nova carteira
                        </h3>

                        <WalletForm
                            key="new-secondary"
                            isPending={isUpdating}
                            onSave={data => handleSave(data)}
                            onCancel={() => setIsAdding(false)}
                        />

                    </div>

                )}

            </section>


            <Link
                to="/checkout"
                className="inline-flex rounded-md border border-[#D88B4C] px-6 py-3 text-sm text-[#D88B4C] hover:bg-[#251711]"
            >
                Retornar ao pagamento
            </Link>

        </div>

    );

};

export const WalletsPage = () => (

    <AccountLayout active="wallets">

        <WalletsContent />

    </AccountLayout>

);