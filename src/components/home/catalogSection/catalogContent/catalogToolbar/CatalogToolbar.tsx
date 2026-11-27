import { Search } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

import type {
    NFTFilters,
    NFTCollection,
    NFTSort
} from "@/types/nft.types";

type CatalogToolbarProps = {
    filters: NFTFilters;
    onChange: (filters: Partial<NFTFilters>) => void;
};

const collections: {
    value: NFTCollection;
    label: string;
}[] = [
    { value: "all", label: "Todos os NFTs" },
    { value: "new", label: "Novos lançamentos" },
    { value: "trending", label: "Em alta" }
];

type SearchFormProps = {
    initialSearch: string;
    onSearch: (search: string) => void;
};

const SearchForm = ({
    initialSearch,
    onSearch
}: SearchFormProps) => {

    const [search, setSearch] = useState(initialSearch);

    const handleSubmit = (
        event: FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();
        onSearch(search.trim());

    };

    return (
        <form
            role="search"
            onSubmit={handleSubmit}
            className="
                flex items-center gap-2 rounded
                border border-[#654532] px-3
            "
        >

            <input
                type="search"
                aria-label="Pesquisar NFTs"
                placeholder="Pesquisar NFTs..."
                value={search}
                onChange={event =>
                    setSearch(event.target.value)
                }
                className="
                    min-w-0 flex-1 bg-transparent py-3
                    text-sm text-[#F5F0EC]
                    placeholder:text-[#C7AA8B]
                    focus-visible:outline-[#D88B4C]
                "
            />

            <button
                type="submit"
                aria-label="Executar pesquisa"
                className="
                    cursor-pointer p-2 text-[#D88B4C]
                    hover:text-[#E99A4B]
                "
            >
                <Search size={18} aria-hidden="true" />
            </button>

        </form>
    );
};

export const CatalogToolbar = ({
    filters,
    onChange
}: CatalogToolbarProps) => {

    return (
        <div className="space-y-3 text-[#F5F0EC] lg:space-y-5">

            <div className="hidden lg:block">

                <SearchForm
                    key={filters.search ?? ""}
                    initialSearch={filters.search ?? ""}
                    onSearch={search => onChange({
                        search: search || undefined
                    })}
                />

            </div>

            <div className="
                flex flex-wrap items-center
                justify-between gap-3 lg:gap-4
            ">

                <div
                    role="group"
                    aria-label="Coleção de NFTs"
                    className="
                        flex w-full items-center
                        justify-between gap-1
                        lg:w-auto lg:gap-4
                    "
                >

                    {collections.map(collection => {

                        const active =
                            (filters.collection ?? "all")
                            === collection.value;

                        return (

                            <button
                                key={collection.value}
                                type="button"
                                aria-pressed={active}
                                onClick={() => onChange({
                                    collection: collection.value
                                })}
                                className={`
                                    cursor-pointer border-b-2
                                    whitespace-nowrap pb-1
                                    text-[clamp(10px,3.2vw,14px)]
                                    transition-colors
                                    hover:text-[#E99A4B]
                                    lg:pb-2 lg:text-xs
                                    ${active
                                        ? "border-[#D88B4C] font-bold text-[#E99A4B]"
                                        : "border-transparent text-[#F5F0EC]"
                                    }
                                `}
                            >
                                {collection.label}
                            </button>

                        );

                    })}

                </div>

                <select
                    aria-label="Ordenar NFTs"
                    value={filters.sort ?? "recent"}
                    onChange={event => onChange({
                        sort: event.target.value as NFTSort
                    })}
                    className="
                        ml-auto cursor-pointer rounded
                        border border-[#654532]
                        bg-[#251711]
                        px-2 py-1.5 text-[11px]
                        text-[#C7AA8B]
                        lg:ml-0 lg:px-3 lg:py-2
                        lg:text-xs
                    "
                >
                    <option value="recent">Mais recentes</option>
                    <option value="price-asc">Menor preço</option>
                    <option value="price-desc">Maior preço</option>
                    <option value="popular">Popularidade</option>
                </select>

            </div>

        </div>
    );
};