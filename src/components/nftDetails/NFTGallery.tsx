import { useState } from "react";
import { Search } from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogTrigger,
    DialogDescription
} from "../ui/dialog";

type NFTGalleryProps = {
    images: string[];
    name: string;
};

export const NFTGallery = ({
    images,
    name
}: NFTGalleryProps) => {

    const [activeIndex, setActiveIndex] = useState(0);
    const [isZoomOpen, setIsZoomOpen] = useState(false);

    const activeImage = images[activeIndex] ?? images[0];

    return (
        <div className="
            mx-auto grid w-full min-w-0
            max-w-[650px] grid-cols-1 gap-3
            sm:gap-4
            lg:grid-cols-[64px_minmax(0,1fr)]
            xl:grid-cols-[80px_minmax(0,1fr)]
        ">

            {/* Miniaturas */}
            <div
                role="group"
                aria-label="Imagens da galeria"
                className="
                    order-last flex min-w-0 gap-3
                    overflow-x-auto p-1
                    lg:order-first lg:flex-col
                    lg:overflow-visible
                "
            >

                {images.map((image, index) => (

                    <button
                        key={index}
                        type="button"
                        aria-label={`Exibir imagem ${index + 1}`}
                        aria-pressed={activeIndex === index}
                        onClick={() => setActiveIndex(index)}
                        className={`
                            aspect-square w-16 shrink-0
                            cursor-pointer overflow-hidden
                            rounded-md border-2
                            transition-colors
                            focus-visible:outline-2
                            focus-visible:outline-offset-2
                            focus-visible:outline-[#D88B4C]
                            lg:w-full
                            ${activeIndex === index
                                ? "border-[#D88B4C]"
                                : "border-transparent hover:border-[#654532]"
                            }
                        `}
                    >

                        <img
                            src={image}
                            alt=""
                            width={80}
                            height={80}
                            decoding="async"
                            className="h-full w-full object-cover"
                        />

                    </button>

                ))}

            </div>

            {/* Imagem principal */}
            <div className="
                relative min-w-0 self-start
                rounded-lg bg-[#251711]
                p-2 sm:p-3
            ">

                <img
                    src={activeImage}
                    alt={name}
                    width={500}
                    height={500}
                    fetchPriority="high"
                    className="
                        block aspect-square w-full
                        rounded-lg object-cover
                        sm:rounded-xl
                    "
                />

                <Dialog
                    open={isZoomOpen}
                    onOpenChange={setIsZoomOpen}
                >

                    <DialogTrigger asChild>

                        <button
                            type="button"
                            aria-label="Ampliar imagem"
                            className="
                                absolute right-4 top-4
                                flex size-11 cursor-pointer
                                items-center justify-center
                                rounded-full bg-[#251711]/90
                                text-[#F5F0EC]
                                hover:text-[#D88B4C]
                                focus-visible:outline-2
                                focus-visible:outline-[#D88B4C]
                            "
                        >
                            <Search size={20} />
                        </button>

                    </DialogTrigger>

                    <DialogContent className="
                        w-[calc(100%-2rem)]
                        !max-w-[750px]
                        max-h-[90dvh] overflow-y-auto
                        border-[#654532]
                        bg-[#251711] p-4
                        text-[#F5F0EC] sm:p-6
                    ">

                        <DialogTitle className="pr-8">
                            {name}
                        </DialogTitle>

                        <DialogDescription className="sr-only">
                            Visualização ampliada da imagem do NFT.
                        </DialogDescription>

                        <img
                            src={activeImage}
                            alt={name}
                            className="
                                max-h-[70dvh] w-full
                                rounded-lg object-contain
                            "
                        />

                    </DialogContent>

                </Dialog>

            </div>

        </div>
    );
};