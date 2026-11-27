import { useState } from "react";
import type { ReactNode } from "react";

import {
    UserRound,
    Wallet,
    ShoppingCart,
    Heart,
    Tag,
    Download,
    CircleHelp,
    LogOut
} from "lucide-react";

import {
    Link,
    useNavigate
} from "@tanstack/react-router";

import { Header } from "@/components/layout/Header";
import { AuthModal } from "@/components/auth/AuthModal";
import { useAuth } from "@/hooks/useAuth";
import { getAuthError } from "@/services/authError";

type Props = {
    active: "profile" | "wallets" | "favorites";
    children: ReactNode;
};

const menuItems = [

    {
        id: "profile",
        label: "Dados do perfil",
        path: "/profile",
        icon: UserRound
    },
    {
        id: "wallets",
        label: "Carteiras",
        path: "/wallets",
        icon: Wallet
    },
    {
        id: "favorites",
        label: "Lista de interesse",
        path: "/favorites",
        icon: Heart
    }

] as const;

const disabledItems = [

    { label: "Atividade", icon: ShoppingCart },
    { label: "Ofertas", icon: Tag },
    { label: "Arquivos baixados", icon: Download },
    { label: "Suporte", icon: CircleHelp }

];

export const AccountLayout = ({ active, children }: Props) => {

    const { user, isLoading, logout } = useAuth();

    const navigate = useNavigate();

    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [error, setError] = useState("");

    const menuClass = `
        flex w-full items-center gap-3
        border-l-[5px] px-4 py-3
        text-sm transition-colors
        lg:px-5 lg:py-4
    `;

    const activeClass =
        "border-[#D88B4C] bg-[#352219] text-[#D88B4C]";

    const inactiveClass =
        "border-transparent text-[#F5F0EC] hover:bg-[#352219]";

    const handleLogout = async () => {

        setError("");

        try {

            await logout.mutateAsync();

            await navigate({ to: "/" });

        } catch (error) {

            setError(getAuthError(error));

        }

    };

    return (

        <div className="
            min-h-screen bg-[#120D0A]
            px-4 py-2 font-mono text-[#F5F0EC]
            sm:px-8 lg:px-16 xl:px-[120px]
        ">

            <Header onLogin={() => setIsAuthOpen(true)} />

            <main className="pb-16 pt-5 lg:pt-8">

                {isLoading ? (

                    <p role="status">
                        Verificando sessão...
                    </p>

                ) : !user ? (

                    <section className="
                        mx-auto max-w-lg rounded-lg
                        bg-[#251711] p-8 text-center
                    ">

                        <h1 className="mb-4 text-xl font-bold">
                            Acesse sua conta
                        </h1>

                        <p className="mb-6 text-sm text-[#B18D72]">
                            Entre para gerenciar seu perfil,
                            carteiras e favoritos.
                        </p>

                        <button
                            type="button"
                            onClick={() => setIsAuthOpen(true)}
                            className="
                                cursor-pointer rounded
                                bg-[#D88B4C] px-8 py-3
                                font-bold text-[#17100C]
                            "
                        >
                            Entrar
                        </button>

                    </section>

                ) : (

                    <div className="
                        grid items-start gap-7
                        lg:grid-cols-[280px_minmax(0,1fr)]
                    ">

                        <aside className="
                            overflow-hidden rounded-md
                            bg-[#251711]
                        ">

                            <h2 className="
                                border-b border-[#654532]
                                px-5 py-4 text-base font-bold
                                lg:px-6 lg:py-5 lg:text-lg
                            ">
                                Meu perfil
                            </h2>

                            <nav aria-label="Minha conta">

                                {menuItems.map(item => (

                                    <Link
                                        key={item.id}
                                        to={item.path}
                                        aria-current={
                                            active === item.id
                                                ? "page"
                                                : undefined
                                        }
                                        className={`
                                            ${menuClass}
                                            ${active === item.id
                                                ? activeClass
                                                : inactiveClass}
                                        `}
                                    >

                                        <item.icon size={19} />

                                        {item.label}

                                    </Link>

                                ))}

                                {disabledItems.map(item => (

                                    <span
                                        key={item.label}
                                        aria-disabled="true"
                                        className={`
                                            ${menuClass}
                                            hidden lg:flex
                                            border-transparent
                                            text-[#B18D72]
                                            opacity-60
                                        `}
                                    >

                                        <item.icon size={19} />

                                        {item.label}

                                    </span>

                                ))}

                                <button
                                    type="button"
                                    aria-label="Sair da conta"
                                    onClick={handleLogout}
                                    disabled={logout.isPending}
                                    className={`
                                        ${menuClass}
                                        ${inactiveClass}
                                        cursor-pointer
                                        border-t border-t-[#654532]
                                        disabled:opacity-50
                                    `}
                                >

                                    <LogOut size={19} />

                                    {logout.isPending
                                        ? "Saindo..."
                                        : "Sair"}

                                </button>

                            </nav>

                            {error && (

                                <p
                                    role="alert"
                                    className="p-4 text-xs text-red-300"
                                >
                                    {error}
                                </p>

                            )}

                        </aside>

                        <section
                            key={user.id}
                            className="min-w-0"
                        >

                            {children}

                        </section>

                    </div>

                )}

            </main>

            <AuthModal
                isOpen={isAuthOpen}
                onClose={() => setIsAuthOpen(false)}
            />

        </div>

    );

};