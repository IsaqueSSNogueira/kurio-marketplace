import { Wallet as WalletIcon, AlertCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";

import type {
    Wallet,
    WalletProvider
} from "@/types/wallet.types";

type WalletSelectorProps = {
    wallets: Wallet[];
    selectedId: string;
    onChange: (id: string) => void;
    networks: string[];
    disabled?: boolean;
};

const providerNames: Record<WalletProvider, string> = {

    walletconnect: "WalletConnect",
    metamask: "MetaMask",
    coinbase: "Coinbase Wallet"

};

const networkNames: Record<string, string> = {

    ethereum: "Ethereum",
    polygon: "Polygon",
    solana: "Solana"

};

export const WalletSelector = ({
    wallets,
    selectedId,
    onChange,
    networks,
    disabled = false
}: WalletSelectorProps) => {

    const requiredNetworks = [...new Set(networks)];

    const hasMultipleNetworks =
        requiredNetworks.length > 1;

    const requiredNetwork = requiredNetworks[0];

    const hasCompatibleWallet = wallets.some(
        wallet =>
            requiredNetworks.length === 1 &&
            wallet.network === requiredNetwork
    );

    return (

        <fieldset
            disabled={disabled}
            className="min-w-0 rounded-lg border border-[#432D21] bg-[#251711] p-5 sm:p-7"
        >

            <legend className="sr-only">
                Carteira e rede
            </legend>

            <div className="mb-2 flex flex-wrap items-center justify-between gap-3">

                <h2 className="text-lg font-bold">
                    Carteira e rede
                </h2>

                {!disabled && (

                    <Link
                        to="/wallets"
                        className="text-xs text-[#D88B4C] hover:underline"
                    >
                        Gerenciar carteiras
                    </Link>

                )}

            </div>

            <p className="mb-5 text-xs text-[#B18D72]">
                Selecione uma carteira para receber seus NFTs.
            </p>

            {requiredNetworks.length > 0 && (

                <div className="mb-5 rounded-md border border-[#654532] p-3 text-xs">

                    <span className="text-[#B18D72]">
                        Rede necessária:{" "}
                    </span>

                    <strong className="text-[#D88B4C]">
                        {requiredNetworks.map(
                            network => networkNames[network] ?? network
                        ).join(", ")}
                    </strong>

                </div>

            )}

            {hasMultipleNetworks && (

                <div
                    role="alert"
                    className="mb-5 flex items-start gap-3 rounded-md border border-[#D88B4C]/40 bg-[#392419] p-4 text-xs text-[#E99A4B]"
                >

                    <AlertCircle size={20} className="shrink-0" />

                    <div className="space-y-3">

                        <p>
                            Seu carrinho possui NFTs de redes diferentes.
                            Nesta demonstração, cada pedido deve utilizar
                            uma única rede.
                        </p>

                        {!disabled && (

                            <Link
                                to="/cart"
                                className="font-bold underline"
                            >
                                Revisar carrinho
                            </Link>

                        )}

                    </div>

                </div>

            )}

            {wallets.length === 0 && (

                <div className="mb-5 rounded-md border border-[#654532] p-4">

                    <p className="text-sm text-[#D88B4C]">
                        Nenhuma carteira cadastrada.
                    </p>

                    <p className="mt-2 text-xs text-[#B18D72]">
                        Cadastre uma carteira para continuar sua compra.
                    </p>

                </div>

            )}

            <div className="flex flex-col gap-3">

                {wallets.map(wallet => {

                    const isCompatible =
                        requiredNetworks.length === 1 &&
                        wallet.network === requiredNetwork;

                    const isSelected =
                        selectedId === wallet.id && isCompatible;

                    return (

                        <label
                            key={wallet.id}
                            className={`
                                flex min-w-0 items-center gap-3
                                rounded-md border p-4
                                transition-colors
                                ${isSelected
                                    ? "border-[#D88B4C] bg-[#392419]"
                                    : "border-[#654532]"}
                                ${isCompatible && !disabled
                                    ? "cursor-pointer hover:border-[#D88B4C]"
                                    : "cursor-not-allowed opacity-50"}
                            `}
                        >

                            <input
                                type="radio"
                                name="checkoutWallet"
                                value={wallet.id}
                                checked={isSelected}
                                disabled={!isCompatible || disabled}
                                required
                                onChange={() => onChange(wallet.id)}
                                className="accent-[#D88B4C]"
                            />

                            <WalletIcon
                                size={23}
                                className="shrink-0 text-[#D88B4C]"
                                aria-hidden="true"
                            />

                            <div className="min-w-0 flex-1">

                                <div className="flex flex-wrap items-center gap-2">

                                    <span className="text-sm font-bold">
                                        {wallet.name}
                                    </span>

                                    {wallet.isPrimary &&
                                        wallet.name.trim().toLowerCase() !== "principal" && (

                                        <span className="text-xs text-[#D88B4C]">
                                            Principal
                                        </span>

                                    )}

                                </div>

                                <p className="mt-1 truncate text-xs text-[#B18D72]">

                                    {wallet.ens ||
                                        `${wallet.address.slice(0, 8)}...${wallet.address.slice(-6)}`}

                                </p>

                                <p className="mt-1 text-xs">

                                    {networkNames[wallet.network]}

                                    {" · "}

                                    {providerNames[wallet.provider]}

                                </p>

                                {!isCompatible && (

                                    <p className="mt-1 text-xs text-[#E99A4B]">
                                        Rede incompatível
                                    </p>

                                )}

                            </div>

                        </label>

                    );

                })}

            </div>

            {!hasCompatibleWallet &&
                !hasMultipleNetworks &&
                requiredNetwork &&
                !disabled && (

                <div className="mt-5 space-y-3 rounded-md border border-[#654532] p-4">

                    <p className="text-xs text-[#E99A4B]">

                        Você precisa de uma carteira da rede{" "}

                        <strong>
                            {networkNames[requiredNetwork] ?? requiredNetwork}
                        </strong>

                        {" "}para finalizar esta compra.

                    </p>

                    <Link
                        to="/wallets"
                        className="inline-flex rounded-md bg-[#D88B4C] px-4 py-3 text-xs font-bold text-[#17100C] hover:bg-[#E99A4B]"
                    >
                        Cadastrar ou editar carteira
                    </Link>

                </div>

            )}

            <p className="mt-5 text-xs leading-relaxed text-[#B18D72]">

                Ambiente de demonstração. Nenhuma carteira real
                será conectada e nenhum valor será transferido.

            </p>

        </fieldset>

    );

};