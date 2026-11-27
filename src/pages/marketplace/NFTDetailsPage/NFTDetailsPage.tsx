import { useState } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { isAxiosError } from "axios";

import { useNFT } from "@/hooks/useNFTs";

import { Header } from "@/components/layout/Header";
import { AuthModal } from "@/components/auth/AuthModal";

import { NFTGallery } from "@/components/nftDetails/NFTGallery";
import { NFTInformation } from "@/components/nftDetails/NFTInformation";
import { NFTDetails } from "@/components/nftDetails/NFTDetails";
import { RelatedNFTs } from "@/components/nftDetails/RelatedNFTs";

export const NFTDetailsPage = () => {

    const { nftId } = useParams({
        from: "/nft/$nftId"
    });

    const [isAuthOpen, setIsAuthOpen] = useState(false);

    const {
        data: nft,
        isPending,
        isError,
        error,
        refetch
    } = useNFT(nftId);

    const notFound = isAxiosError(error)
        && error.response?.status === 404;

    return (
        <div className="
            min-h-screen w-full bg-[#120D0A]
            px-4 py-2 font-mono text-[#F5F0EC]
            sm:px-8 lg:px-16 xl:px-[120px]
        ">

            <Header
                onLogin={() => setIsAuthOpen(true)}
            />

            <main className="
                mx-auto w-full min-w-0 max-w-[1440px]
                py-5 md:py-8
            ">

                <nav
                    aria-label="Localização"
                    className="
                        mb-5 flex flex-wrap items-center
                        gap-2 text-xs sm:text-sm
                    "
                >

                    <Link
                        to="/"
                        className="hover:text-[#D88B4C]"
                    >
                        Início
                    </Link>

                    <span aria-hidden="true">/</span>

                    <Link
                        to="/"
                        hash="catalog"
                        className="hover:text-[#D88B4C]"
                    >
                        Mercado
                    </Link>

                </nav>

                {/* Carregamento */}
                {isPending && (

                    <div
                        role="status"
                        aria-label="Carregando NFT"
                        className="
                            grid gap-6 lg:gap-8
                            lg:grid-cols-2
                            motion-safe:animate-pulse
                        "
                    >

                        <div className="
                            mx-auto aspect-square w-full
                            max-w-[600px] rounded-lg
                            bg-[#38271E]
                        " />

                        <div className="min-w-0 space-y-5">

                            <div className="h-8 w-3/4 rounded bg-[#38271E]" />
                            <div className="h-6 w-1/3 rounded bg-[#38271E]" />
                            <div className="h-24 rounded bg-[#38271E]" />
                            <div className="h-12 w-full rounded bg-[#38271E]" />

                        </div>

                    </div>

                )}

                {/* Erros */}
                {isError && (

                    <div
                        role="alert"
                        className="
                            flex min-h-[400px]
                            flex-col items-center
                            justify-center gap-5
                            px-4 text-center
                        "
                    >

                        <h1 className="text-xl font-bold sm:text-2xl">

                            {notFound
                                ? "NFT não encontrado"
                                : "Não foi possível carregar o NFT"
                            }

                        </h1>

                        {!notFound && (

                            <button
                                type="button"
                                onClick={() => void refetch()}
                                className="
                                    min-h-11 cursor-pointer rounded
                                    bg-[#D88B4C] px-5 py-2
                                    font-bold text-[#17100C]
                                    hover:bg-[#E99A4B]
                                "
                            >
                                Tentar novamente
                            </button>

                        )}

                        <Link
                            to="/"
                            className="text-[#D88B4C] underline"
                        >
                            Voltar ao catálogo
                        </Link>

                    </div>

                )}

                {/* Conteúdo principal */}
                {nft && !isError && (

                    <div className="
                        min-w-0 space-y-12
                        md:space-y-16 lg:space-y-24
                    ">

                        <section
                            aria-label="Informações e compra do NFT"
                            className="
                                grid min-w-0 items-start
                                gap-6 md:gap-8 lg:gap-10
                                lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]
                            "
                        >

                            <NFTGallery
                                key={`gallery-${nft.id}`}
                                name={nft.name}
                                images={[
                                    nft.image,
                                    nft.image,
                                    nft.image,
                                    nft.image
                                ]}
                            />

                            <NFTInformation
                                key={`information-${nft.id}`}
                                nft={nft}
                            />

                        </section>

                        <NFTDetails nft={nft} />

                        <RelatedNFTs nft={nft} />

                    </div>

                )}

            </main>

            <AuthModal
                isOpen={isAuthOpen}
                onClose={() => setIsAuthOpen(false)}
            />

        </div>
    );
};