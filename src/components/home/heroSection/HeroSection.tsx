import { useState, useEffect } from "react";
import { Pause, Play } from "lucide-react";

import { HeroContent } from "./heroContent/HeroContent";
import { FeaturedNFT } from "./featuredNFT/FeaturedNFT";

import nft1 from "@/assets/nft/nft-1.png";
import nft2 from "@/assets/nft/nft-2.png";
import nft3 from "@/assets/nft/nft-3.png";

const featuredNFTs = [
    {
        image: nft1,
        alt: "Retrato digital de um macaco com óculos escuros e jaqueta verde"
    },
    {
        image: nft2,
        alt: "Obra digital da coleção de NFTs em destaque"
    },
    {
        image: nft3,
        alt: "Retrato artístico da coleção de NFTs em destaque"
    }
];

export const HeroSection = () => {

    const [activeIndex, setActiveIndex] = useState(0);

    const [isPaused, setIsPaused] = useState(
        () => window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    );

    const featuredNFT = featuredNFTs[activeIndex];

    const nextNFT =
        featuredNFTs[(activeIndex + 1) % featuredNFTs.length];

    const handleNext = () => {
        setActiveIndex(previous =>
            (previous + 1) % featuredNFTs.length
        );
    };

    useEffect(() => {

        if (isPaused) return;

        const interval = setInterval(() => {

            setActiveIndex(previous =>
                (previous + 1) % featuredNFTs.length
            );

        }, 5000);

        return () => clearInterval(interval);

    }, [isPaused, activeIndex]);

    return (
        <section
            aria-labelledby="hero-title"
            className="
                relative grid w-full
                grid-cols-[1.3fr_1fr]
                items-start gap-x-2
                overflow-hidden rounded-[30px]
                bg-gradient-to-br
                from-[#815633] via-[#4A3020]
                to-[#251711]
                px-4 pt-3 pb-1

                md:grid-cols-2 md:items-center
                md:gap-10 md:rounded-none
                md:bg-none md:px-0 md:py-8
                lg:gap-16
            "
        >

            {/* Decoração mobile */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute
                    -left-20 -top-12
                    h-72 w-64 rotate-[-25deg]
                    rounded-full bg-[#E3A368]/10
                    md:hidden
                "
            />

            <div className="
                relative z-10 min-w-0
                md:col-start-1 md:row-start-1
            ">

                <HeroContent />

            </div>

            <div className="
                relative z-10 min-w-0
                pt-0.5 md:col-start-2
                md:row-span-2 md:row-start-1
                md:pt-0
            ">

                <FeaturedNFT
                    image={featuredNFT.image}
                    alt={featuredNFT.alt}
                    nextImage={nextNFT.image}
                    onNext={handleNext}
                />

            </div>

            {/* Controles do carrossel */}
            <div
                role="group"
                aria-label="Controles dos NFTs em destaque"
                className="
                    relative z-10 col-span-2
                    flex items-center justify-center
                    md:col-span-1 md:justify-end
                "
            >

                {featuredNFTs.map((nft, index) => (

                    <button
                        key={nft.image}
                        type="button"
                        aria-label={`Exibir destaque ${index + 1}`}
                        aria-pressed={activeIndex === index}
                        onClick={() => setActiveIndex(index)}
                        className="
                            flex h-7 w-4 cursor-pointer
                            items-center justify-center
                            rounded-full
                            focus-visible:outline-2
                            focus-visible:outline-[#E99A4B]
                            md:h-8 md:w-8
                        "
                    >

                        <span
                            aria-hidden="true"
                            className={`
                                h-[7px] w-[7px]
                                rounded-full
                                ${activeIndex === index
                                    ? "bg-[#F1B477]"
                                    : "bg-[#A87449]"
                                }
                            `}
                        />

                    </button>

                ))}

                <button
                    type="button"
                    onClick={() =>
                        setIsPaused(previous => !previous)
                    }
                    aria-label={
                        isPaused
                            ? "Continuar carrossel"
                            : "Pausar carrossel"
                    }
                    className="
                        ml-1 flex h-7 w-7
                        cursor-pointer items-center
                        justify-center rounded-full
                        text-[#D8A66D]
                        focus-visible:outline-2
                    "
                >

                    {isPaused
                        ? <Play size={12} aria-hidden="true" />
                        : <Pause size={12} aria-hidden="true" />
                    }

                </button>

            </div>

        </section>
    );
};