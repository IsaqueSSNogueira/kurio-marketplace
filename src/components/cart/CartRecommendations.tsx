import { useNFTs } from "@/hooks/useNFTs";

import { NFTCard } from "@/components/home/catalogSection/catalogContent/nftGrid/NFTCard";

export const CartRecommendations = () => {

    const { data, isPending, isError, refetch } = useNFTs({
        sort: "popular",
        limit: 5
    });

    return (
        <section className="mt-24 hidden md:block">

            <h2 className="
                mb-8 border-b border-[#38271E]
                pb-2 text-base font-bold
                text-[#D88B4C]
            ">
                Colecionadores também viram
            </h2>

            {isPending ? (

                <div className="grid grid-cols-5 gap-5">

                    {Array.from({ length: 5 }, (_, index) => (

                        <div
                            key={index}
                            className="
                                aspect-[3/4] animate-pulse
                                rounded bg-[#251711]
                                motion-reduce:animate-none
                            "
                        />

                    ))}

                </div>

            ) : isError ? (

                <div className="space-y-2 text-sm">

                    <p>Não foi possível carregar as recomendações.</p>

                    <button
                        type="button"
                        onClick={() => void refetch()}
                        className="cursor-pointer text-[#D88B4C]"
                    >
                        Tentar novamente
                    </button>

                </div>

            ) : (

                <div className="grid grid-cols-5 gap-5">

                    {data?.items.map(nft => (

                        <NFTCard key={nft.id} nft={nft} />

                    ))}

                </div>

            )}

        </section>
    );

};