import { Link, useLocation } from "@tanstack/react-router";

import { HeaderActions } from "./HeaderActions/HeaderActions";

type HeaderProps = {
    onLogin: () => void;
};

export const Header = ({ onLogin }: HeaderProps) => {

    const { pathname, hash } = useLocation();

    const isHome = pathname === "/" && hash !== "catalog";

    const isMarket =
        (pathname === "/" && hash === "catalog") ||
        pathname.startsWith("/nft/");

    const navClass = "flex h-full items-center border-b-[3px] text-sm transition-colors focus-visible:outline-2 lg:text-base";

    const activeClass =
        "border-[#E99A4B] font-semibold text-[#E99A4B]";

    const inactiveClass =
        "border-transparent hover:text-[#E99A4B]";

    return (

        <header className="relative w-full bg-[#120D0A] text-[#F5F0EC]">

            <div className="grid min-h-[69px] grid-cols-[auto_1fr] items-center gap-x-4 border-b border-[#38271E] lg:h-[69px] lg:grid-cols-[1fr_auto_1fr]">

                <Link
                    to="/"
                    aria-label="Kurio - Página inicial"
                    className="text-sm font-bold tracking-[2px] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                    KURIO
                </Link>

                <nav
                    aria-label="Navegação principal"
                    className="order-last col-span-2 flex min-h-12 items-center justify-center gap-4 sm:gap-8 lg:order-none lg:col-span-1 lg:h-full lg:gap-8"
                >

                    <Link
                        to="/"
                        activeOptions={{ exact: true }}
                        aria-current={isHome ? "page" : undefined}
                        className={`${navClass} ${isHome ? activeClass : inactiveClass}`}
                    >
                        Início
                    </Link>

                    <Link
                        to="/"
                        hash="catalog"
                        aria-current={isMarket ? "location" : undefined}
                        className={`${navClass} ${isMarket ? activeClass : inactiveClass}`}
                    >
                        Mercado
                    </Link>

                    <span
                        title="Fora do escopo da demonstração"
                        aria-disabled="true"
                        className="text-sm text-[#E8E1DC] lg:text-base"
                    >
                        Criadores
                    </span>

                    <span
                        title="Fora do escopo da demonstração"
                        aria-disabled="true"
                        className="text-sm text-[#E8E1DC] lg:text-base"
                    >
                        Aprenda
                    </span>

                </nav>

                <HeaderActions onLogin={onLogin} />

            </div>

        </header>

    );

};