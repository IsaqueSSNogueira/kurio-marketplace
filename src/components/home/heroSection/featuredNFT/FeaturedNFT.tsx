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
            aspect-square w-full max-w-[450px]
            justify-self-center overflow-hidden
            rounded-2xl md:justify-self-end
        ">
            <img
                src={image}
                alt={alt}
                width={450}
                height={450}
                className="h-full w-full object-cover"
            />
        </div>
    );
};