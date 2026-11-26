import { useQueries } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

import { AccountLayout } from "@/components/account/AccountLayout";

import { NFTCard } from "@/components/home/catalogSection/catalogContent/nftGrid/NFTCard";

import { useFavorites } from "@/hooks/useFavorites";
import { nftKeys } from "@/hooks/useNFTs";

import { nftService } from "@/services/nft.service";

const FavoritesContent = () => {

    const {
        favoriteIds,
        isLoading,
        isError,
        isReady,
        query
    } = useFavorites();

    const nftQueries = useQueries({

        queries: favoriteIds.map(nftId => ({

            queryKey: nftKeys.detail(nftId),

            queryFn: ({ signal }: { signal: AbortSignal }) =>
                nftService.getById(nftId, signal),

            enabled: isReady,

            staleTime: 30000

        }))

    });

    return (

        <div>

            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

                <h1 className="text-xl font-bold">
                    Lista de interesse
                </h1>

                {isReady && !isLoading && !isError && (

                    <span className="text-sm text-[#B18D72]">
                        {favoriteIds.length} NFTs
                    </span>

                )}

            </div>

            {isLoading ? (

                <div
                    role="status"
                    aria-label="Carregando favoritos"
                    className="grid grid-cols-2 gap-5 lg:grid-cols-3"
                >

                    {Array.from({ length: 3 }, (_, index) => (

                        <div
                            key={index}
                            className="aspect-square animate-pulse rounded-md bg-[#251711] motion-reduce:animate-none"
                        />

                    ))}

                </div>

            ) : isError ? (

                <div role="alert">

                    <p>
                        Não foi possível carregar seus favoritos.
                    </p>

                    <button
                        type="button"
                        onClick={() => query.refetch()}
                        className="mt-4 cursor-pointer text-[#D88B4C]"
                    >
                        Tentar novamente
                    </button>

                </div>

            ) : !favoriteIds.length ? (

                <div className="flex flex-col items-center rounded-lg border border-[#654532] bg-[#251711] px-6 py-16 text-center">

                    <Heart
                        size={40}
                        className="mb-5 text-[#D88B4C]"
                    />

                    <h2 className="mb-3 text-lg font-bold">
                        Sua lista está vazia
                    </h2>

                    <p className="mb-6 max-w-sm text-sm text-[#B18D72]">
                        Favorite seus NFTs preferidos para encontrá-los
                        facilmente mais tarde.
                    </p>

                    <Link
                        to="/"
                        hash="catalog"
                        className="rounded-md bg-[#D88B4C] px-6 py-3 text-sm font-bold text-[#17100C]"
                    >
                        Explorar mercado
                    </Link>

                </div>

            ) : (

                <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-3">

                    {nftQueries.map((result, index) => (

                        <div
                            key={favoriteIds[index]}
                            className="min-w-0"
                        >

                            {result.isPending ? (

                                <div
                                    role="status"
                                    aria-label="Carregando NFT"
                                    className="aspect-square animate-pulse rounded-md bg-[#251711] motion-reduce:animate-none"
                                />

                            ) : result.isError ? (

                                <div className="rounded-md border border-[#654532] p-4 text-xs">

                                    <p role="alert">
                                        NFT indisponível.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => result.refetch()}
                                        className="mt-3 cursor-pointer text-[#D88B4C]"
                                    >
                                        Tentar novamente
                                    </button>

                                </div>

                            ) : result.data ? (

                                <NFTCard nft={result.data} />

                            ) : null}

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

};

export const FavoritesPage = () => (

    <AccountLayout active="favorites">

        <FavoritesContent />

    </AccountLayout>

);