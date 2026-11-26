import { useNFTs } from "../../hooks/useNFTs";

import { NFTCard } from
    "../home/catalogSection/catalogContent/nftGrid/NFTCard";

import type { NFT } from "../../types/nft.types";

type RelatedNFTsProps = {
    nft: NFT;
};

export const RelatedNFTs = ({ nft }: RelatedNFTsProps) => {

    const { data, isPending, isError, refetch } = useNFTs({
        sort: "recent",
        limit: 6
    });

    const relatedNFTs = (data?.items ?? [])
        .filter(item => item.id !== nft.id)
        .slice(0, 5);

    return (
        <section className="space-y-6">

            <h2 className="
                border-b border-[#38271E]
                pb-3 font-bold text-[#D88B4C]
            ">
                Explore outros NFTs
            </h2>

            {isError ? (

                <button
                    type="button"
                    onClick={() => void refetch()}
                    className="cursor-pointer text-[#D88B4C]"
                >
                    Tentar carregar novamente
                </button>

            ) : (

                <div className="
                    grid grid-cols-2 gap-5
                    sm:grid-cols-3 lg:grid-cols-5
                ">

                    {isPending
                        ? Array.from({ length: 5 }, (_, index) => (
                            <div key={index}>
                                <div className="
                                    aspect-square rounded
                                    bg-[#38271E]
                                    motion-safe:animate-pulse
                                " />
                                <div className="
                                    mt-3 h-4 w-3/4
                                    rounded bg-[#38271E]
                                " />
                            </div>
                        ))
                        : relatedNFTs.map(item => (
                            <NFTCard
                                key={item.id}
                                nft={item}
                            />
                        ))
                    }

                </div>

            )}

        </section>
    );
};