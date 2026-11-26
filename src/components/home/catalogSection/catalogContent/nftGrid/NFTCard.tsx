import { Heart } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { NFT } from "../../../../../types/nft.types";

type NFTCardProps = {
    nft: NFT;
};

export const NFTCard = ({ nft }: NFTCardProps) => {

    const isAvailable = nft.editions.some(
        edition => edition.availableQuantity > 0
    );

    return (
        <article className="group min-w-0">

            <Link
                to="/nft/$nftId"
                params={{ nftId: nft.id }}
                className="
                    block rounded-sm
                    focus-visible:outline-2
                    focus-visible:outline-[#D88B4C]
                "
            >

                <div className="
                    relative aspect-square w-full
                    overflow-hidden rounded-sm
                    bg-[#251711]
                ">

                    <img
                        src={nft.image}
                        alt={nft.name}
                        width={300}
                        height={300}
                        loading="lazy"
                        className="
                            h-full w-full object-cover
                            transition-transform duration-300
                            motion-safe:group-hover:scale-105
                        "
                    />

                    {!isAvailable && (
                        <span className="
                            absolute bottom-2 left-2
                            rounded bg-[#120D0A]/90
                            px-2 py-1 text-xs text-white
                        ">
                            Esgotado
                        </span>
                    )}

                </div>

                <h3 className="
                    mt-3 truncate text-sm
                    font-medium text-[#F5F0EC]
                    group-hover:text-[#E99A4B]
                ">
                    {nft.name}
                </h3>

            </Link>

            <div className="mt-1 flex items-center justify-between">

                <div className="flex flex-wrap items-center gap-2">

                    <span className="text-sm font-bold text-[#D88B4C]">
                        {nft.price} ETH
                    </span>

                    {nft.previousPrice && (
                        <span className="text-xs text-[#C7AA8B] line-through">
                            {nft.previousPrice} ETH
                        </span>
                    )}

                </div>

                <button
                    type="button"
                    disabled
                    title="Favoritos ainda indisponíveis"
                    aria-label={`Favoritar ${nft.name}`}
                    className="cursor-not-allowed p-1 text-[#C7AA8B]"
                >
                    <Heart size={17} aria-hidden="true" />
                </button>

            </div>

        </article>
    );
};