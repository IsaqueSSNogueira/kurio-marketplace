import { useState, useEffect } from "react";
import { Pause, Play } from "lucide-react";

import { HeroContent } from "./heroContent/HeroContent";
import { FeaturedNFT } from "./featuredNFT/FeaturedNFT";

import nft1 from "../../../assets/nft/nft-1.png";
import nft2 from "../../../assets/nft/nft-2.png";
import nft3 from "../../../assets/nft/nft-3.png";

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
    const [isPaused, setIsPaused] = useState(false);

    const featuredNFT = featuredNFTs[activeIndex];

    useEffect(() => {

        if (isPaused) return;

        const interval = setInterval(() => {
            setActiveIndex(previous =>
                (previous + 1) % featuredNFTs.length
            );
        }, 5000);

        return () => clearInterval(interval);

    }, [isPaused]);

    console.log(activeIndex, featuredNFT.image);

    return (
        <section
            aria-labelledby="hero-title"
            className="
                grid w-full grid-cols-1 items-center
                gap-8 py-8
                md:grid-cols-2 md:gap-10
                lg:gap-16 lg:py-8
            "
        >

            <div className="flex h-full flex-col justify-center">

                <HeroContent />

                {/* Controles do carrossel */}
                <div
                    role="group"
                    aria-label="Controles dos NFTs em destaque"
                    className="mt-6 flex items-center justify-center gap-1 md:justify-end"
                >

                    {featuredNFTs.map((nft, index) => (
                        <button
                            key={nft.image}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Exibir destaque ${index + 1}`}
                            aria-pressed={activeIndex === index}
                            className="
                                flex h-8 w-8 cursor-pointer
                                items-center justify-center
                                rounded-full
                                focus-visible:outline-2
                                focus-visible:outline-[#E99A4B]
                            "
                        >
                            <span
                                aria-hidden="true"
                                className={`
                                    h-2 w-2 rounded-full
                                    transition-colors
                                    ${activeIndex === index
                                        ? "bg-[#D88B4C]"
                                        : "bg-[#795033]"
                                    }
                                `}
                            />
                        </button>
                    ))}

                    <button
                        type="button"
                        onClick={() => setIsPaused(previous => !previous)}
                        aria-label={
                            isPaused
                                ? "Continuar carrossel"
                                : "Pausar carrossel"
                        }
                        className="
                            flex h-8 w-8 cursor-pointer
                            items-center justify-center
                            rounded-full text-[#D88B4C]
                            hover:text-[#E99A4B]
                            focus-visible:outline-2
                        "
                    >
                        {isPaused
                            ? <Play size={14} aria-hidden="true" />
                            : <Pause size={14} aria-hidden="true" />
                        }
                    </button>

                </div>

            </div>

            <FeaturedNFT
                image={featuredNFT.image}
                alt={featuredNFT.alt}
            />

        </section>
    );
};