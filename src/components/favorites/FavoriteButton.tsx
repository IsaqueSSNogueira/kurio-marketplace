import { useState } from "react";
import { Heart } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";

import { AuthModal } from "@/components/auth/AuthModal";
import { getAuthError } from "@/services/authError";

type Props = {
    nftId: string;
    className?: string;
};

export const FavoriteButton = ({
    nftId,
    className = ""
}: Props) => {

    const {
        user,
        isLoading: isAuthLoading
    } = useAuth();

    const {
        isFavorite,
        isUpdating,
        isReady,
        isLoading,
        isError,
        toggleFavorite
    } = useFavorites();

    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [error, setError] = useState("");

    const selected = isFavorite(nftId);

    const handleFavorite = async () => {

        setError("");

        if (!user) {

            setIsAuthOpen(true);

            return;

        }

        if (!isReady || isUpdating || isLoading) return;

        try {

            await toggleFavorite.mutateAsync({

                nftId,

                isFavorite: selected

            });

        } catch (error) {

            setError(getAuthError(error));

        }

    };

    return (

        <>

            <button
                type="button"
                aria-label={
                    selected
                        ? "Remover dos favoritos"
                        : "Adicionar aos favoritos"
                }
                aria-pressed={selected}
                disabled={
                    isAuthLoading ||
                    isUpdating ||
                    isLoading ||
                    isError ||
                    Boolean(user && !isReady)
                }
                onClick={event => {

                    event.preventDefault();
                    event.stopPropagation();

                    void handleFavorite();

                }}
                className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-[#D88B4C] disabled:cursor-not-allowed disabled:opacity-50 ${
                    selected
                        ? "text-[#D88B4C]"
                        : "text-[#F5F0EC] hover:text-[#D88B4C]"
                } ${className}`}
            >

                <Heart
                    size={21}
                    fill={selected ? "currentColor" : "none"}
                />

            </button>

            {error && (

                <span
                    role="alert"
                    className="text-xs text-red-300"
                >
                    {error}
                </span>

            )}

            {isAuthOpen && (

                <AuthModal
                    isOpen={isAuthOpen}
                    onClose={() => setIsAuthOpen(false)}
                />

            )}

        </>

    );

};