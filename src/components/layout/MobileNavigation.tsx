import {
    House,
    Heart,
    ShoppingCart,
    UserRound,
    ScanLine,
    RefreshCw
} from "lucide-react";

import {
    Link,
    useLocation
} from "@tanstack/react-router";

import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";

type MobileNavigationProps = {
    onLogin: () => void;
};

export const MobileNavigation = ({
    onLogin
}: MobileNavigationProps) => {

    const { pathname } = useLocation();

    const {
        user,
        isLoading,
        session
    } = useAuth();

    const {
        totalQuantity,
        isReady
    } = useCart();

    const actionClass = (active: boolean) => `

        relative flex h-11 w-11
        cursor-pointer items-center
        justify-center rounded-xl
        focus-visible:outline-2

        ${active
            ? "text-[#E99A4B]"
            : "text-[#C7AA8B]"
        }

    `;

    return (
        <nav
            aria-label="Navegação mobile"
            className="
                fixed inset-x-0 bottom-0 z-40
                rounded-t-[28px]
                bg-[#251711]
                px-4 pt-3
                pb-[max(14px,env(safe-area-inset-bottom))]
                shadow-[0_-8px_30px_rgba(0,0,0,0.2)]
                lg:hidden
            "
        >

            <div className="
                grid grid-cols-5
                items-center justify-items-center
                gap-1
            ">

                <Link
                    to="/"
                    aria-label="Início"
                    className={actionClass(pathname === "/")}
                >
                    <House size={22} />
                </Link>

                <Link
                    to="/favorites"
                    aria-label="Favoritos"
                    className={actionClass(pathname === "/favorites")}
                >
                    <Heart size={22} />
                </Link>

                <Link
                    to="/"
                    hash="catalog"
                    aria-label="Explorar NFTs"
                    className="
                        -mt-7 flex h-14 w-14
                        items-center justify-center
                        rounded-full
                        bg-gradient-to-br
                        from-[#E9B47D] to-[#B87840]
                        text-[#F5F0EC]
                        shadow-lg
                        focus-visible:outline-2
                    "
                >
                    <ScanLine size={28} strokeWidth={1.5} />
                </Link>

                <Link
                    to="/cart"
                    aria-label={
                        isReady
                            ? `Carrinho com ${totalQuantity} itens`
                            : "Carrinho"
                    }
                    className={actionClass(pathname === "/cart")}
                >

                    <ShoppingCart size={22} />

                    {isReady && totalQuantity > 0 && (

                        <span className="
                            absolute right-0 top-0
                            flex h-4 min-w-4 items-center
                            justify-center rounded-full
                            bg-[#D88B4C] px-1
                            text-[10px] font-bold
                            text-[#17100C]
                        ">
                            {totalQuantity}
                        </span>

                    )}

                </Link>

                {isLoading ? (

                    <span
                        role="status"
                        aria-label="Carregando sessão"
                        className="
                            flex h-11 w-11
                            items-center justify-center
                            text-[#C7AA8B]
                        "
                    >
                        ...
                    </span>

                ) : session.isError ? (

                    <button
                        type="button"
                        aria-label="Tentar carregar sessão novamente"
                        onClick={() => void session.refetch()}
                        className={actionClass(false)}
                    >
                        <RefreshCw size={20} />
                    </button>

                ) : user ? (

                    <Link
                        id="mobile-auth-action"
                        to="/profile"
                        aria-label="Meu perfil"
                        className={actionClass(pathname === "/profile")}
                    >
                        <UserRound size={22} />
                    </Link>

                ) : (

                    <button
                        id="mobile-auth-action"
                        type="button"
                        onClick={onLogin}
                        aria-label="Entrar"
                        className={actionClass(false)}
                    >
                        <UserRound size={22} />
                    </button>

                )}

            </div>

        </nav>
    );
};