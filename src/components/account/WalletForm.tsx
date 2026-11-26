import { useState } from "react";
import type { FormEvent } from "react";

import type {
    Wallet,
    CreateWalletRequest
} from "@/types/wallet.types";

type Props = {
    wallet?: Wallet;
    isPrimary?: boolean;
    isPending: boolean;
    onSave: (data: CreateWalletRequest) => Promise<void>;
    onCancel?: () => void;
};

const inputClass =
    "h-11 w-full rounded-md border border-[#654532] bg-transparent px-3 text-sm text-[#F5F0EC] outline-none placeholder:text-[#B18D72] focus:border-[#D88B4C]";

const labelClass =
    "flex min-w-0 flex-col gap-2 text-sm";

export const WalletForm = ({
    wallet,
    isPrimary = false,
    isPending,
    onSave,
    onCancel
}: Props) => {

    const [data, setData] = useState<CreateWalletRequest>({

        name: wallet?.name ?? "",
        address: wallet?.address ?? "",
        network: wallet?.network ?? "ethereum",
        provider: wallet?.provider ?? "metamask",
        ens: wallet?.ens ?? "",
        isPrimary: wallet?.isPrimary ?? isPrimary

    });

    const updateField = <K extends keyof CreateWalletRequest,>(
        field: K,
        value: CreateWalletRequest[K]
    ) => {

        setData(current => ({
            ...current,
            [field]: value
        }));

    };

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();

        if (isPending) return;

        await onSave({
            ...data,
            name: data.name.trim(),
            address: data.address.trim(),
            ens: data.ens.trim()
        });

    };

    return (

        <form onSubmit={handleSubmit}>

            <fieldset
                disabled={isPending}
                className="grid min-w-0 gap-x-7 gap-y-5 disabled:opacity-60 sm:grid-cols-2"
            >

                <label className={labelClass}>

                    Apelido da carteira *

                    <input
                        required
                        minLength={2}
                        maxLength={40}
                        value={data.name}
                        onChange={event => updateField("name", event.target.value)}
                        placeholder="Minha carteira"
                        className={inputClass}
                    />

                </label>

                <label className={labelClass}>

                    Rede *

                    <select
                        value={data.network}
                        onChange={event => {

                            const network = event.target.value as CreateWalletRequest["network"];

                            setData(current => ({
                                ...current,
                                network,
                                ens: network === "solana" ? "" : current.ens
                            }));

                        }}
                        className={`${inputClass} cursor-pointer`}
                    >

                        <option className="bg-[#251711]" value="ethereum">
                            Ethereum
                        </option>

                        <option className="bg-[#251711]" value="polygon">
                            Polygon
                        </option>

                        <option className="bg-[#251711]" value="solana">
                            Solana
                        </option>

                    </select>

                </label>

                <label className={`${labelClass} sm:col-span-2`}>

                    Endereço da carteira *

                    <input
                        required
                        value={data.address}
                        onChange={event => updateField("address", event.target.value)}
                        placeholder={data.network === "solana" ? "Endereço Solana" : "0x..."}
                        className={inputClass}
                    />

                </label>

                <label className={labelClass}>

                    Tipo de carteira *

                    <select
                        value={data.provider}
                        onChange={event => updateField(
                            "provider",
                            event.target.value as CreateWalletRequest["provider"]
                        )}
                        className={`${inputClass} cursor-pointer`}
                    >

                        <option className="bg-[#251711]" value="metamask">
                            MetaMask
                        </option>

                        <option className="bg-[#251711]" value="walletconnect">
                            WalletConnect
                        </option>

                        <option className="bg-[#251711]" value="coinbase">
                            Coinbase Wallet
                        </option>

                    </select>

                </label>

                <label className={labelClass}>

                    Nome ENS (opcional)

                    <input
                        disabled={data.network === "solana"}
                        value={data.ens}
                        onChange={event => updateField("ens", event.target.value)}
                        placeholder="colecionador.eth"
                        className={`${inputClass} disabled:opacity-40`}
                    />

                </label>

                <label className="flex cursor-pointer items-center gap-3 text-sm sm:col-span-2">

                    <input
                        type="checkbox"
                        checked={data.isPrimary}
                        disabled={wallet?.isPrimary || isPrimary}
                        onChange={event => updateField("isPrimary", event.target.checked)}
                        className="h-4 w-4 accent-[#D88B4C]"
                    />

                    Definir como carteira principal

                </label>

                <div className="flex flex-wrap items-center gap-5 sm:col-span-2">

                    <button
                        type="submit"
                        disabled={isPending}
                        className="min-h-11 cursor-pointer rounded-md bg-[#D88B4C] px-7 py-3 text-sm font-bold text-[#17100C] hover:bg-[#E99A4B] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isPending ? "Salvando..." : "Salvar carteira"}
                    </button>

                    {onCancel && (

                        <button
                            type="button"
                            onClick={onCancel}
                            className="cursor-pointer text-sm text-[#B18D72] hover:text-white"
                        >
                            Cancelar
                        </button>

                    )}

                </div>

            </fieldset>

        </form>

    );

};