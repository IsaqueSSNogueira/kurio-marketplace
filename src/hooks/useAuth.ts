import {
    useQuery,
    useMutation,
    useQueryClient,
    useIsMutating
} from "@tanstack/react-query";

import { isAxiosError } from "axios";
import { authService } from "@/services/auth.service";

import {
    getToken,
    setToken,
    removeToken
} from "@/services/token";


export const SESSION_KEY = ["auth", "session"] as const;

const LOGIN_KEY = ["auth", "login"] as const;

const LOGOUT_KEY = ["auth", "logout"] as const;


export const useAuth = () => {

    const queryClient = useQueryClient();

    const isLoggingIn = useIsMutating({
        mutationKey: LOGIN_KEY
    }) > 0;

    const isLoggingOut = useIsMutating({
        mutationKey: LOGOUT_KEY
    }) > 0;

    const isAuthChanging = isLoggingIn || isLoggingOut;


    // Limpar dados privados
    const clearPrivateCache = async () => {

        const privateKeys = [
            "cart",
            "profile",
            "wallets",
            "favorites",
            "orders"
        ];

        const filters = {
            predicate: (query: {
                queryKey: readonly unknown[]
            }) => privateKeys.includes(
                String(query.queryKey[0])
            )
        };

        await queryClient.cancelQueries(filters);

        queryClient.removeQueries(filters);

    };


    // Consultar sessão
    const session = useQuery({

        queryKey: SESSION_KEY,

        queryFn: async ({ signal }) => {

            const token = getToken();

            if (!token) return null;

            try {

                return await authService.session(signal);

            } catch (error) {

                if (
                    !signal.aborted &&
                    getToken() === token &&
                    isAxiosError(error) &&
                    error.response?.status === 401
                ) {

                    removeToken();

                    await clearPrivateCache();

                    return null;

                }

                throw error;

            }

        },

        enabled: !isAuthChanging,

        staleTime: 0,

        refetchOnWindowFocus: true,

        refetchInterval: 30000

    });


    // Cadastro
    const register = useMutation({

        mutationFn: authService.register

    });


    // Login
    const login = useMutation({

        mutationKey: LOGIN_KEY,

        mutationFn: authService.login,

        onMutate: async () => {

            await queryClient.cancelQueries({
                queryKey: SESSION_KEY,
                exact: true
            });

        },

        onSuccess: async (data) => {

            await clearPrivateCache();

            setToken(data.token);

            queryClient.setQueryData(
                SESSION_KEY,
                data
            );

        }

    });


    // Logout
    const logout = useMutation({

        mutationKey: LOGOUT_KEY,

        mutationFn: authService.logout,

        onMutate: async () => {

            await queryClient.cancelQueries({
                queryKey: SESSION_KEY,
                exact: true
            });

        },

        onSuccess: async () => {

            removeToken();

            queryClient.setQueryData(
                SESSION_KEY,
                null
            );

            await clearPrivateCache();

        }

    });


    const token = getToken();

    const user =
        !isAuthChanging &&
        token &&
        session.data?.token === token
            ? session.data.user
            : null;


    return {

        user,

        isAuthenticated: Boolean(user),

        isLoading:
            session.isPending || isAuthChanging,

        isLoggingIn,

        isLoggingOut,

        isAuthChanging,

        session,

        register,

        login,

        logout

    };

};