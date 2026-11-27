type FeaturedNFTProps = {
    image: string;
    alt: string;
    nextImage: string;
    onNext: () => void;
};

export const FeaturedNFT = ({
    image,
    alt,
    nextImage,
    onNext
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

            <button
                type="button"
                aria-label="Exibir próximo NFT em destaque"
                onClick={onNext}
                className="
                    absolute -bottom-2 left-3
                    aspect-square w-[42%]
                    cursor-pointer rounded-2xl
                    overflow-hidden
                    focus-visible:outline-2
                    focus-visible:outline-[#E99A4B]
                    md:hidden
                "
            >
                <img
                    src={nextImage}
                    alt=""
                    width={80}
                    height={80}
                    className="
                        h-full w-full object-cover
                    "
                />
            </button>

        </div>
    );
};