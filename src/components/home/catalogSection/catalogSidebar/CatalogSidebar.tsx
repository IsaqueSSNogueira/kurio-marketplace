import { useState } from "react";
import type { FormEvent } from "react";
import Decimal from "decimal.js";

import type {
    NFTFilters,
    NFTCategory,
    NFTNetwork,
    NFTListResponse
} from "../../../../types/nft.types";

import featuredImage from "../../../../assets/nft/nft-2.png";

type CatalogSidebarProps = {
    filters: NFTFilters;
    facets?: NFTListResponse["facets"];
    onChange: (filters: Partial<NFTFilters>) => void;
    onClear: () => void;
};

const categories: {
    value: NFTCategory;
    label: string;
}[] = [
    { value: "digital-art", label: "Arte digital" },
    { value: "photography", label: "Fotografia" },
    { value: "music", label: "Música" },
    { value: "3d-art", label: "Arte 3D" },
    { value: "collectibles", label: "Colecionáveis" },
    { value: "generative", label: "Generativa" },
    { value: "games", label: "Jogos" },
    { value: "memberships", label: "Assinaturas" },
    { value: "utility", label: "Utilidade" }
];

const networks: {
    value: NFTNetwork;
    label: string;
}[] = [
    { value: "ethereum", label: "Ethereum" },
    { value: "polygon", label: "Polygon" },
    { value: "solana", label: "Solana" }
];

const inputClass = `
    w-full min-w-0 rounded border border-[#654532]
    bg-transparent px-2 py-2 text-xs text-[#F5F0EC]
    focus-visible:outline-2 focus-visible:outline-[#D88B4C]
`;

type PriceFormProps = {
    minPrice?: string;
    maxPrice?: string;
    onChange: CatalogSidebarProps["onChange"];
};

const PriceForm = ({
    minPrice,
    maxPrice,
    onChange
}: PriceFormProps) => {

    const [min, setMin] = useState(minPrice ?? "");
    const [max, setMax] = useState(maxPrice ?? "");
    const [error, setError] = useState("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {

        event.preventDefault();
        setError("");

        const pattern = /^\d+(\.\d{1,18})?$/;

        if (
            (min && !pattern.test(min)) ||
            (max && !pattern.test(max))
        ) {
            setError("Informe valores válidos.");
            return;
        }

        if (min && max && new Decimal(min).gt(max)) {
            setError("O preço mínimo supera o máximo.");
            return;
        }

        onChange({
            minPrice: min || undefined,
            maxPrice: max || undefined
        });

    };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">

            <h3 className="text-sm font-bold">
                Faixa de preço
            </h3>

            <div className="grid grid-cols-2 gap-2">

                <label className="space-y-1 text-xs">
                    <span>Mínimo (ETH)</span>
                    <input
                        type="text"
                        inputMode="decimal"
                        value={min}
                        placeholder="0.02"
                        onChange={event =>
                            setMin(event.target.value.replace(",", "."))
                        }
                        className={inputClass}
                    />
                </label>

                <label className="space-y-1 text-xs">
                    <span>Máximo (ETH)</span>
                    <input
                        type="text"
                        inputMode="decimal"
                        value={max}
                        placeholder="12.30"
                        onChange={event =>
                            setMax(event.target.value.replace(",", "."))
                        }
                        className={inputClass}
                    />
                </label>

            </div>

            {error && (
                <p role="alert" className="text-xs text-red-400">
                    {error}
                </p>
            )}

            <button
                type="submit"
                className="
                    cursor-pointer rounded bg-[#D88B4C]
                    px-5 py-2 text-xs font-bold text-[#17100C]
                    hover:bg-[#E99A4B]
                "
            >
                Aplicar
            </button>

        </form>
    );
};

export const CatalogSidebar = ({
    filters,
    facets,
    onChange,
    onClear
}: CatalogSidebarProps) => {

    return (
        <aside
            aria-label="Filtros do catálogo"
            className="space-y-6 text-[#F5F0EC]"
        >

            <div className="rounded-sm bg-[#251711] p-5">

                <h2 className="mb-5 font-bold">
                    Coleções
                </h2>

                <div className="space-y-2">

                    {categories.map(category => {

                        const active =
                            filters.category === category.value;

                        return (
                            <button
                                key={category.value}
                                type="button"
                                aria-pressed={active}
                                onClick={() => onChange({
                                    category: active
                                        ? undefined
                                        : category.value
                                })}
                                className={`
                                    flex w-full cursor-pointer
                                    items-center justify-between
                                    py-1 text-left text-sm
                                    transition-colors hover:text-[#E99A4B]
                                    ${active
                                        ? "text-[#E99A4B]"
                                        : "text-[#C7AA8B]"
                                    }
                                `}
                            >
                                <span>{category.label}</span>
                                <span>
                                    {facets?.categories[category.value] ?? "—"}
                                </span>
                            </button>
                        );

                    })}

                </div>

                <div className="my-5 border-t border-[#654532]" />

                <PriceForm
                    key={`${filters.minPrice ?? ""}-${filters.maxPrice ?? ""}`}
                    minPrice={filters.minPrice}
                    maxPrice={filters.maxPrice}
                    onChange={onChange}
                />

                <div className="my-5 border-t border-[#654532]" />

                <h3 className="mb-3 text-sm font-bold">
                    Rede
                </h3>

                <div className="space-y-2">

                    {networks.map(network => {

                        const active =
                            filters.network === network.value;

                        return (
                            <button
                                key={network.value}
                                type="button"
                                aria-pressed={active}
                                onClick={() => onChange({
                                    network: active
                                        ? undefined
                                        : network.value
                                })}
                                className={`
                                    flex w-full cursor-pointer
                                    justify-between py-1 text-sm
                                    hover:text-[#E99A4B]
                                    ${active
                                        ? "text-[#E99A4B]"
                                        : "text-[#C7AA8B]"
                                    }
                                `}
                            >
                                <span>{network.label}</span>
                                <span>
                                    {facets?.networks[network.value] ?? "—"}
                                </span>
                            </button>
                        );

                    })}

                </div>

                <button
                    type="button"
                    onClick={onClear}
                    className="
                        mt-5 cursor-pointer text-xs
                        text-[#D88B4C] underline
                        hover:text-[#E99A4B]
                    "
                >
                    Limpar filtros
                </button>

            </div>

            {/* Banner promocional */}
            <div className="
                relative hidden overflow-hidden
                rounded bg-[#251711] lg:block
            ">

                <div className="absolute inset-x-0 top-0 z-10 bg-[#251711]/90 p-4 text-center">

                    <p className="font-bold text-[#D88B4C]">
                        NFT EM DESTAQUE
                    </p>

                    <p className="mt-1 text-xs">
                        OFERTA LIMITADA
                    </p>

                </div>

                <img
                    src={featuredImage}
                    alt="NFT promocional em destaque"
                    loading="lazy"
                    width={270}
                    height={360}
                    className="aspect-[3/4] w-full object-cover"
                />

            </div>

        </aside>
    );
};