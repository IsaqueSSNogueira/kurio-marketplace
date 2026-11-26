import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { isAxiosError } from "axios";
import { authService } from "../services/auth.service";

import {
    getToken,
    setToken,
    removeToken
} from "../services/token";

const SESSION_KEY = ["auth", "session"];

export const useAuth = () => {

    const queryClient = useQueryClient();

    // Consultar e recuperar a sessão
    const session = useQuery({

        queryKey: SESSION_KEY,

        queryFn: async ({ signal }) => {

            if (!getToken()) return null;

            try {
                return await authService.session(signal);

            } catch (error) {

                if (
                    isAxiosError(error) &&
                    error.response?.status === 401
                ) {
                    removeToken();
                    return null;
                }

                throw error;
            }
        },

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

        mutationFn: authService.login,

        onSuccess: async (data) => {

            await queryClient.cancelQueries();

            queryClient.removeQueries();

            setToken(data.token);

            queryClient.setQueryData(
                SESSION_KEY,
                data
            );
        }
    });

    // Logout
    const logout = useMutation({

        mutationFn: authService.logout,

        onSuccess: async () => {

            removeToken();

            await queryClient.cancelQueries();

            queryClient.removeQueries();

            queryClient.setQueryData(
                SESSION_KEY,
                null
            );
        }
    });

    return {
        user: session.data?.user ?? null,
        isAuthenticated: !!session.data?.user,
        isLoading: session.isPending,
        session,
        register,
        login,
        logout
    };
};