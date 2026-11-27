import { Link } from "@tanstack/react-router";

import { FavoriteButton } from "@/components/favorites/FavoriteButton";

import type { NFT } from "@/types/nft.types";

type NFTCardProps = {
    nft: NFT;
};

export const NFTCard = ({ nft }: NFTCardProps) => {

    const isAvailable = nft.editions.some(
        edition => edition.availableQuantity > 0
    );

    return (
        <article className="group relative min-w-0">

            <Link
                to="/nft/$nftId"
                params={{ nftId: nft.id }}
                className="
                    block rounded-2xl
                    focus-visible:outline-2
                    focus-visible:outline-[#D88B4C]
                    md:rounded-sm
                "
            >

                <div className="
                    relative aspect-[7/8] w-full
                    overflow-hidden rounded-[20px]
                    bg-[#2B1B14] px-1 py-3

                    md:aspect-square md:rounded-sm
                    md:bg-[#251711] md:p-0
                ">

                    <img
                        src={nft.image}
                        alt={nft.name}
                        width={300}
                        height={300}
                        loading="lazy"
                        className="
                            h-full w-full rounded-2xl
                            object-cover
                            transition-transform duration-300
                            motion-safe:group-hover:scale-105
                            md:rounded-none
                        "
                    />

                    {!isAvailable && (

                        <span className="
                            absolute bottom-4 left-2
                            rounded bg-[#120D0A]/90
                            px-2 py-1 text-xs text-white
                        ">
                            Esgotado
                        </span>

                    )}

                </div>

                <h3 className="
                    mt-2 truncate px-2 text-sm
                    font-medium text-[#F5F0EC]
                    group-hover:text-[#E99A4B]
                    md:mt-3 md:px-0
                ">
                    {nft.name}
                </h3>

            </Link>

            <p className="
                mt-1 hidden text-xs capitalize
                text-[#C7AA8B] md:block
            ">
                {nft.network}
            </p>

            <div className="
                mt-0.5 flex items-center
                justify-between px-2
                md:mt-1 md:px-0
            ">

                <div className="flex flex-wrap items-center gap-2">

                    <span className="
                        text-base font-bold
                        text-[#E99A4B] md:text-sm
                    ">
                        {nft.price} ETH
                    </span>

                    {nft.previousPrice && (

                        <span className="
                            text-[11px] text-[#C7AA8B]
                            line-through md:text-xs
                        ">
                            {nft.previousPrice} ETH
                        </span>

                    )}

                </div>

                <div className="
                    absolute right-2 top-4
                    rounded-full bg-[#382419]
                    md:static md:bg-transparent
                ">

                    <FavoriteButton nftId={nft.id} />

                </div>

            </div>

        </article>
    );
};