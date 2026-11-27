import { ArrowRight } from "lucide-react";

export const HeroContent = () => {

    return (
        <div className="
            flex min-w-0 flex-col items-start
            gap-1.5 md:gap-4 lg:pl-8
        ">

            <p className="
                text-[10px] text-[#F5F0EC]
                md:text-xs md:tracking-widest
            ">
                Bem-vindo à Kurio
            </p>

            <h1
                id="hero-title"
                className="
                    text-base font-bold leading-relaxed
                    text-[#F5F0EC]
                    sm:text-xl md:text-[28px]
                    lg:text-4xl
                "
            >
                <span className="md:hidden">
                    SEJA DONO DA CULTURA DIGITAL
                </span>

                <span className="hidden md:inline">
                    SEJA DONO DO FUTURO
                    <br />
                    DA ARTE DIGITAL
                </span>
            </h1>

            <p className="
                text-xs leading-relaxed
                text-[#C7AA8B]
                md:hidden
            ">
                Descubra NFTs selecionados de
                criadores do mundo todo.
            </p>

            <p className="
                hidden max-w-[550px]
                text-sm leading-6
                text-[#C7AA8B] md:block
            ">
                Descubra NFTs selecionados de criadores emergentes
                e consagrados. Colecione arte digital rara, apoie
                artistas e tenha uma parte da cultura da internet.
            </p>

            <a
                href="#catalog"
                className="
                    inline-flex items-center gap-2
                    text-xs font-bold text-[#E99A4B]
                    transition-colors
                    focus-visible:outline-2
                    focus-visible:outline-offset-4

                    md:mt-2 md:min-h-10
                    md:rounded-md md:bg-[#D88B4C]
                    md:px-7 md:py-2 md:text-sm
                    md:text-[#17100C]
                    md:hover:bg-[#E99A4B]
                "
            >
                EXPLORAR

                <ArrowRight
                    size={15}
                    className="md:hidden"
                    aria-hidden="true"
                />

            </a>

        </div>
    );
};