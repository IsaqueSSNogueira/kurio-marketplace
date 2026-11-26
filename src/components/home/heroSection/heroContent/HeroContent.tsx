export const HeroContent = () => {

    return (
        <div className="
            flex flex-col items-start gap-4
            lg:pl-8
        ">

            <p className="text-xs tracking-widest text-[#F5F0EC]">
                Bem-vindo à Kurio
            </p>

            <h1
                id="hero-title"
                className="
                    text-[28px] font-bold leading-[1.5]
                    text-[#F5F0EC]
                    sm:text-3xl
                    lg:text-4xl
                "
            >
                SEJA DONO DO FUTURO
                <br />
                DA ARTE DIGITAL
            </h1>

            <p className="
                max-w-[550px] text-sm leading-6
                text-[#C7AA8B]
            ">
                Descubra NFTs selecionados de criadores emergentes
                e consagrados. Colecione arte digital rara, apoie
                artistas e tenha uma parte da cultura da internet.
            </p>

            <a
                href="#catalog"
                className="
                    mt-2 inline-flex min-h-10
                    items-center justify-center
                    rounded-md bg-[#D88B4C]
                    px-7 py-2 text-sm font-bold
                    text-[#17100C]
                    transition-colors
                    hover:bg-[#E99A4B]
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[#E99A4B]
                "
            >
                EXPLORAR
            </a>

        </div>
    );
};