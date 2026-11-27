import { useSearch, useNavigate } from "@tanstack/react-router";

import { CatalogSidebar } from "./catalogSidebar/CatalogSidebar";
import { CatalogContent } from "./catalogContent/CatalogContent";

import { useNFTs } from "@/hooks/useNFTs";
import type { NFTFilters } from "@/types/nft.types";

export const CatalogSection = () => {

    const filters = useSearch({ from: "/" });
    const navigate = useNavigate({ from: "/" });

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

    return (
        <section
            aria-label="Catálogo de NFTs"
            className="
                grid grid-cols-1 items-start
                gap-4 py-3
                lg:grid-cols-[270px_minmax(0,1fr)]
                lg:gap-10 lg:py-8
            "
        >

            <div className="hidden lg:block">

                <CatalogSidebar
                    filters={filters}
                    facets={query.data?.facets}
                    onChange={updateFilters}
                    onClear={clearFilters}
                />

            </div>

            <CatalogContent
                filters={filters}
                query={query}
                onChange={updateFilters}
            />

        </section>
    );
};