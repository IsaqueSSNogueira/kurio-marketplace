import {
    House,
    Heart,
    ShoppingCart,
    UserRound,
    ScanLine,
    LogOut
} from "lucide-react";

import {
    Link,
    useLocation
} from "@tanstack/react-router";

import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { getAuthError } from "@/services/authError";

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
        session,
        logout
    } = useAuth();

    const {
        totalQuantity,
        isReady
    } = useCart();

    const actionClass = (active: boolean) => `

        relative flex min-h-11 min-w-11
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
                px-4 pt-6
                pb-[max(18px,env(safe-area-inset-bottom))]
                shadow-[0_-8px_30px_rgba(0,0,0,0.2)]
                lg:hidden
            "
        >

            {logout.isError && (

                <p
                    role="alert"
                    className="mb-3 text-center text-xs text-red-300"
                >
                    {getAuthError(logout.error)}
                </p>

            )}

            <div className="
                grid grid-cols-[1fr_1fr_1.2fr_1fr_1fr]
                items-center justify-items-center gap-1
            ">

                <Link
                    to="/"
                    aria-label="Início"
                    className={actionClass(pathname === "/")}
                >
                    <House size={21} />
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
                        -mt-12 flex h-[62px] w-[62px]
                        items-center justify-center
                        rounded-full
                        bg-gradient-to-br
                        from-[#E9B47D] to-[#B87840]
                        text-[#F5F0EC]
                        shadow-lg
                        focus-visible:outline-2
                    "
                >
                    <ScanLine size={29} strokeWidth={1.5} />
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

                    <ShoppingCart size={21} />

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

                    <span role="status" className="text-[#C7AA8B]">
                        ...
                    </span>

                ) : session.isError ? (

                    <button
                        type="button"
                        onClick={() => void session.refetch()}
                        className="text-xs text-[#D88B4C]"
                    >
                        Tentar novamente
                    </button>

                ) : user ? (

                    <div className="flex flex-col items-center">

                        <Link
                            id="mobile-auth-action"
                            to="/profile"
                            aria-label="Meu perfil"
                            className={actionClass(pathname === "/profile")}
                        >
                            <UserRound size={22} />
                        </Link>

                        <button
                            type="button"
                            aria-label="Sair da conta"
                            disabled={logout.isPending}
                            onClick={() => logout.mutate()}
                            className="
                                flex min-h-8 min-w-8
                                cursor-pointer items-center
                                justify-center
                                text-[#C7AA8B]
                                disabled:opacity-50
                            "
                        >
                            <LogOut size={14} />
                        </button>

                    </div>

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