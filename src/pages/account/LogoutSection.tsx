import { LogOut } from "lucide-react";

import { useNavigate } from "@tanstack/react-router";

import { useAuth } from "@/hooks/useAuth";
import { getAuthError } from "@/services/authError";

export const LogoutSection = () => {

    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {

        logout.mutate(undefined, {
            onSuccess: () => {
                void navigate({ to: "/" });
            }
        });

    };

    return (
        <section className="
            border-t border-[#654532]
            pt-8
        ">

            <h2 className="mb-3 text-xl font-bold">
                Sessão
            </h2>

            <p className="mb-5 text-sm text-[#C7AA8B]">
                Encerre sua sessão neste dispositivo.
            </p>

            <button
                type="button"
                aria-label="Sair da conta"
                disabled={logout.isPending}
                onClick={handleLogout}
                className="
                    flex min-h-11 w-full
                    cursor-pointer items-center
                    justify-center gap-3
                    rounded-md border border-red-400/40
                    px-6 py-3 text-sm
                    font-medium text-red-300
                    transition-colors
                    hover:bg-red-400/10
                    focus-visible:outline-2
                    disabled:opacity-50
                    sm:w-auto
                "
            >

                <LogOut size={18} aria-hidden="true" />

                {logout.isPending
                    ? "Saindo..."
                    : "Sair da conta"}

            </button>

            {logout.isError && (

                <p role="alert" className="mt-3 text-sm text-red-300">
                    {getAuthError(logout.error)}
                </p>

            )}

        </section>
    );
};