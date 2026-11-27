import { useState } from "react";
import type { FormEvent } from "react";

import {
    Search,
    SlidersHorizontal
} from "lucide-react";

import {
    useSearch,
    useNavigate
} from "@tanstack/react-router";

import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogDescription
} from "@/components/ui/dialog";

import { CatalogSidebar } from "./catalogSidebar/CatalogSidebar";

import { useNFTs } from "@/hooks/useNFTs";

import type { NFTFilters } from "@/types/nft.types";

export const MobileCatalogSearch = () => {

    const filters = useSearch({ from: "/" });
    const navigate = useNavigate({ from: "/" });

    const [isOpen, setIsOpen] = useState(false);

    const query = useNFTs({
        ...filters,
        limit: 9
    });

    const updateFilters = (changes: Partial<NFTFilters>) => {

        void navigate({
            search: previous => ({
                ...previous,
                ...changes,
                page: changes.page ?? 1
            }),
            resetScroll: false
        });

    };

    const clearFilters = () => {

        void navigate({
            search: {
                collection: "all",
                sort: "recent",
                page: 1
            },
            resetScroll: false
        });

    };

    const handleSearch = (
        event: FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();

        const data = new FormData(event.currentTarget);

        const search = String(data.get("search")).trim();

        updateFilters({
            search: search || undefined
        });

    };

    return (
        <div className="mb-4 flex items-center gap-2 lg:hidden">

            <form
                role="search"
                onSubmit={handleSearch}
                className="
                    flex h-[46px] min-w-0 flex-1
                    items-center gap-2 rounded-[10px]
                    bg-[#251711] px-3
                "
            >

                <button
                    type="submit"
                    aria-label="Executar pesquisa"
                    className="cursor-pointer text-[#BA965F]"
                >
                    <Search size={21} strokeWidth={1.6} />
                </button>

                <input
                    key={filters.search ?? ""}
                    type="search"
                    name="search"
                    aria-label="Pesquisar NFTs"
                    defaultValue={filters.search ?? ""}
                    placeholder="Explorar coleções"
                    className="
                        min-w-0 flex-1 bg-transparent
                        text-sm font-semibold
                        text-[#F5F0EC]
                        placeholder:text-[#BA965F]
                        focus-visible:outline-[#D88B4C]
                    "
                />

            </form>

            <button
                type="button"
                aria-label="Abrir filtros"
                aria-haspopup="dialog"
                onClick={() => setIsOpen(true)}
                className="
                    flex h-[46px] w-[46px]
                    shrink-0 cursor-pointer
                    items-center justify-center
                    rounded-[14px]
                    bg-gradient-to-br
                    from-[#966039] to-[#D88B4C]
                    text-[#17100C]
                "
            >
                <SlidersHorizontal size={20} />
            </button>

            <Dialog
                open={isOpen}
                onOpenChange={setIsOpen}
            >

                <DialogContent className="
                    !max-h-[85dvh]
                    !w-[calc(100%-2rem)]
                    overflow-y-auto
                    !border-[#654532]
                    !bg-[#251711]
                    !text-[#F5F0EC]
                    font-mono
                ">

                    <DialogTitle>
                        Filtrar NFTs
                    </DialogTitle>

                    <DialogDescription className="text-[#C7AA8B]">
                        Personalize sua pesquisa no catálogo.
                    </DialogDescription>

                    <CatalogSidebar
                        filters={filters}
                        facets={query.data?.facets}
                        onChange={updateFilters}
                        onClear={clearFilters}
                    />

                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="
                            min-h-12 w-full cursor-pointer
                            rounded-lg bg-[#D88B4C]
                            text-sm font-bold text-[#17100C]
                        "
                    >
                        Exibir resultados
                    </button>

                </DialogContent>

            </Dialog>

        </div>
    );
};