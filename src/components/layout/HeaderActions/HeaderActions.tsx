import {
    Search,
    ShoppingCart,
    LogIn,
    LogOut,
    UserRound
} from "lucide-react";

import { Link } from "@tanstack/react-router";

import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { getAuthError } from "@/services/authError";

type HeaderActionsProps = {
    onLogin: () => void;
};

const actionClass = `
    flex min-h-9 cursor-pointer items-center
    justify-center gap-1.5 rounded
    bg-[#D88B4C] px-3 text-xs font-semibold
    text-[#17100C] transition-colors
    hover:bg-[#E99A4B]
    disabled:cursor-not-allowed
    disabled:opacity-50
`;

export const HeaderActions = ({
    onLogin
}: HeaderActionsProps) => {

    const {
        user,
        isLoading,
        session,
        logout
    } = useAuth();

    const {
        totalQuantity,
        isReady,
        isLoading: isCartLoading,
        isError: isCartError
    } = useCart();

    const cartQuantity = totalQuantity;

    return (
        <div className="
            relative flex min-w-0 items-center
            justify-end gap-3 sm:gap-5
        ">

            {/* Pesquisa */}
            <Link
                to="/"
                hash="catalog"
                aria-label="Pesquisar"
                className="
                    cursor-pointer text-[#F5F0EC]
                    transition-colors
                    hover:text-[#E99A4B]
                "
            >
                <Search size={22} strokeWidth={2} />
            </Link>


            {/* Carrinho */}
            <Link
                to="/cart"
                aria-label={
                    isReady && !isCartLoading && !isCartError
                        ? `Carrinho com ${cartQuantity} itens`
                        : "Carrinho"
                }
                className="
                    relative cursor-pointer
                    text-[#F5F0EC]
                    transition-colors
                    hover:text-[#E99A4B]
                "
            >

                <ShoppingCart
                    size={24}
                    strokeWidth={1.8}
                />

                <span className="
                    absolute -right-3 -top-2
                    flex min-h-4 min-w-4
                    items-center justify-center
                    rounded-full bg-[#E99A4B]
                    px-1 text-[10px] font-bold
                    text-[#17100C]
                ">

                    {isCartLoading || isCartError
                        ? "—"
                        : cartQuantity
                    }

                </span>

            </Link>


            {/* Sessão */}
            {isLoading ? (

                <span
                    role="status"
                    className="text-xs text-[#C7AA8B]"
                >
                    ...
                </span>

            ) : session.isError ? (

                <button
                    type="button"
                    onClick={() => void session.refetch()}
                    className="
                        cursor-pointer text-xs
                        text-[#D88B4C]
                    "
                >
                    Tentar novamente
                </button>

            ) : user ? (

                <div className="flex items-center gap-2">

                    {/* Perfil */}
                    <a
                        id="header-auth-action"
                        href="/profile"
                        className={actionClass} 
                    >

                        <UserRound size={16} />

                        <span className="
                            hidden max-w-24 truncate sm:inline
                        ">
                            {user.username}
                        </span>

                    </a>


                    {/* Logout */}
                    <button
                        type="button"
                        aria-label="Sair da conta"
                        disabled={logout.isPending}
                        onClick={() => logout.mutate()}
                        className="
                            cursor-pointer text-[#F5F0EC]
                            hover:text-[#E99A4B]
                            disabled:opacity-50
                        "
                    >
                        <LogOut size={19} />
                    </button>

                </div>

            ) : (

                /* Login */
                <button
                    id="header-auth-action"
                    type="button"
                    onClick={onLogin}
                    className={actionClass}
                >

                    <LogIn size={16} />

                    Entrar

                </button>

            )}


            {/* Erro de logout */}
            {logout.isError && (

                <p
                    role="alert"
                    className="
                        absolute right-0 top-full z-20 mt-3
                        w-52 rounded bg-[#251711]
                        p-3 text-xs text-red-300
                    "
                >
                    {getAuthError(logout.error)}
                </p>

            )}

        </div>
    );

};