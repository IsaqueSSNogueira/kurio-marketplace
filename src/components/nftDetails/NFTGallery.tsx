import { useState } from "react";
import { Search } from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogTitle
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
            grid min-w-0 grid-cols-1 gap-4
            sm:grid-cols-[80px_minmax(0,1fr)]
        ">

            {/* Miniaturas */}
            <div className="
                order-last flex gap-3
                sm:order-first sm:flex-col
            ">

                {images.map((image, index) => (

                    <button
                        key={index}
                        type="button"
                        aria-label={`Exibir imagem ${index + 1}`}
                        aria-pressed={activeIndex === index}
                        onClick={() => setActiveIndex(index)}
                        className={`
                            aspect-square w-16 cursor-pointer
                            overflow-hidden rounded-md
                            border-2 sm:w-full
                            ${activeIndex === index
                                ? "border-[#D88B4C]"
                                : "border-transparent"
                            }
                        `}
                    >

                        <img
                            src={image}
                            alt=""
                            width={80}
                            height={80}
                            className="h-full w-full object-cover"
                        />

                    </button>

                ))}

            </div>

            {/* Imagem principal */}
            <div className="
                relative self-start rounded-md
                bg-[#251711] p-3
            ">

                <img
                    src={activeImage}
                    alt={name}
                    width={500}
                    height={500}
                    className="
                        aspect-square w-full
                        rounded-xl object-cover
                    "
                />

                <button
                    type="button"
                    aria-label="Ampliar imagem"
                    onClick={() => setIsZoomOpen(true)}
                    className="
                        absolute right-4 top-4
                        cursor-pointer rounded-full
                        bg-[#251711] p-2 text-[#F5F0EC]
                        hover:text-[#D88B4C]
                    "
                >
                    <Search size={20} />
                </button>

            </div>

            <Dialog
                open={isZoomOpen}
                onOpenChange={setIsZoomOpen}
            >

                <DialogContent className="
                    !max-w-[750px] border-[#654532]
                    bg-[#251711] text-[#F5F0EC]
                ">

                    <DialogTitle>{name}</DialogTitle>

                    <img
                        src={activeImage}
                        alt={name}
                        className="
                            max-h-[75dvh] w-full
                            rounded-lg object-contain
                        "
                    />

                </DialogContent>

            </Dialog>

        </div>
    );
};