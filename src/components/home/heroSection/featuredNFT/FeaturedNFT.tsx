import nft2 from "@/assets/nft/nft-2.png";

type FeaturedNFTProps = {
    image: string;
    alt: string;
};

export const FeaturedNFT = ({
    image,
    alt
}: FeaturedNFTProps) => {

    return (
        <div className="
            relative aspect-square w-full
            max-w-[450px] justify-self-center
            self-start md:justify-self-end
        ">

            <img
                src={image}
                alt={alt}
                width={450}
                height={450}
                className="
                    h-full w-full rounded-2xl
                    object-cover
                "
            />

            <img
                src={nft2}
                alt=""
                aria-hidden="true"
                width={80}
                height={80}
                className="
                    absolute -bottom-2 left-3
                    aspect-square w-[42%]
                    rounded-2xl object-cover
                    md:hidden
                "
            />

        </div>
    );
};