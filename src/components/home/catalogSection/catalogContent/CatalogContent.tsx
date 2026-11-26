import type { UseQueryResult } from "@tanstack/react-query";

import { CatalogToolbar } from "./catalogToolbar/CatalogToolbar";
import { NFTGrid } from "./nftGrid/NFTGrid";
import { Pagination } from "./pagination/Pagination";

import type {
    NFTFilters,
    NFTListResponse
} from "../../../../types/nft.types";

type CatalogContentProps = {
    filters: NFTFilters;
    query: UseQueryResult<NFTListResponse, Error>;
    onChange: (filters: Partial<NFTFilters>) => void;
};

export const CatalogContent = ({
    filters,
    query,
    onChange
}: CatalogContentProps) => {

    const {
        data,
        isPending,
        isError,
        isFetching,
        isPlaceholderData,
        refetch
    } = query;

    return (
        <div className="min-w-0 space-y-6">

            <CatalogToolbar
                filters={filters}
                onChange={onChange}
            />

            <div className="min-h-5">

                <p
                    role="status"
                    className="text-xs text-[#C7AA8B]"
                >
                    {isFetching
                        ? "Carregando NFTs..."
                        : isError
                            ? ""
                            : `${data?.total ?? 0} NFTs encontrados`
                    }
                </p>

            </div>

            {isError && (
                <div
                    role="alert"
                    className="
                        flex min-h-[300px] flex-col
                        items-center justify-center
                        gap-4 rounded bg-[#251711]
                        p-5 text-center
                    "
                >

                    <h3 className="font-bold text-[#F5F0EC]">
                        Não foi possível carregar o catálogo
                    </h3>

                    <p className="text-sm text-[#C7AA8B]">
                        Tente novamente em alguns instantes.
                    </p>

                    <button
                        type="button"
                        disabled={isFetching}
                        onClick={() => void refetch()}
                        className="
                            cursor-pointer rounded bg-[#D88B4C]
                            px-5 py-2 text-sm font-bold text-[#17100C]
                        "
                    >
                        Tentar novamente
                    </button>

                </div>
            )}

            {!isError && (

                <>

                    <NFTGrid
                        items={data?.items ?? []}
                        isLoading={isPending || isPlaceholderData}
                    />

                    {data && !isPlaceholderData && (

                        <Pagination
                            page={data.page}
                            totalPages={data.totalPages}
                            disabled={isFetching}
                            onChange={page => onChange({ page })}
                        />

                    )}

                    {data && !isPlaceholderData &&
                        data.total > 0 &&
                        data.page > data.totalPages && (

                            <button
                                type="button"
                                onClick={() => onChange({ page: 1 })}
                                className="cursor-pointer text-[#D88B4C] underline"
                            >
                                Voltar à primeira página
                            </button>

                        )
                    }

                </>

            )}

        </div>
    );
};