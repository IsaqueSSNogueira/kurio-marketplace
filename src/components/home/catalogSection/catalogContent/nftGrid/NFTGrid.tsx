import { NFTCard } from "./NFTCard";
import type { NFT } from "@/types/nft.types";

type NFTGridProps = {
    items: NFT[];
    isLoading: boolean;
};

export const NFTGrid = ({
    items,
    isLoading
}: NFTGridProps) => {

    if (!isLoading && items.length === 0) {

        return (
            <div className="
                flex min-h-[300px] flex-col
                items-center justify-center
                gap-3 text-center
            ">

                <h3 className="text-lg font-bold text-[#F5F0EC]">
                    Nenhum NFT encontrado
                </h3>

                <p className="text-sm text-[#C7AA8B]">
                    Experimente alterar os filtros da pesquisa.
                </p>

            </div>
        );

    }

    return (
        <div
            aria-busy={isLoading}
            className="
                grid grid-cols-2
                items-start gap-x-4 gap-y-6
                pb-6
                md:grid-cols-3 md:gap-x-6
                md:gap-y-8 md:pb-0
            "
        >

            {isLoading

                ? Array.from({ length: 9 }, (_, index) => (

                    <div
                        key={index}
                        aria-hidden="true"
                        className="
                            motion-safe:animate-pulse
                            max-md:even:translate-y-4
                        "
                    >

                        <div className="
                            aspect-[7/8] rounded-[20px]
                            bg-[#38271E]
                            md:aspect-square md:rounded
                        " />

                        <div className="
                            mt-3 h-4 w-3/4
                            rounded bg-[#38271E]
                        " />

                        <div className="
                            mt-2 h-4 w-1/3
                            rounded bg-[#38271E]
                        " />

                    </div>

                ))

                : items.map(nft => (

                    <div
                        key={nft.id}
                        className="
                            min-w-0
                            max-md:even:translate-y-4
                        "
                    >

                        <NFTCard nft={nft} />

                    </div>

                ))
            }

        </div>
    );
};