import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { profileService } from "@/services/profile.service";
import { getToken } from "@/services/token";
import { useAuth } from "./useAuth";

import type {
    UpdateProfileRequest,
    UpdatePasswordRequest
} from "@/types/profile.types";


export const profileKeys = {

    all: ["profile"] as const,

    owner: (
        userId: string,
        token: string | null
    ) => [
        "profile",
        userId,
        token
    ] as const

};


export const useProfile = () => {

    const queryClient = useQueryClient();

    const {
        user,
        isLoading: isAuthLoading,
        isAuthChanging,
        session
    } = useAuth();

    const token = getToken();

    const queryKey = profileKeys.owner(
        user?.id ?? "",
        token
    );


    const isReady =
        Boolean(user && token) &&
        !isAuthLoading &&
        !isAuthChanging &&
        !session.isError;


    const ensureSession = () => {

        if (
            !isReady ||
            getToken() !== token ||
            queryClient.isMutating({
                mutationKey: ["auth"]
            }) > 0
        ) {

            throw new Error(
                "Sessão inválida ou em atualização."
            );

        }

        return { token, queryKey };

    };


    // Consultar perfil
    const profile = useQuery({

        queryKey,

        queryFn: ({ signal }) =>
            profileService.get(signal),

        enabled: isReady,

        staleTime: 30000

    });


    // Atualizar perfil
    const updateProfile = useMutation({

        mutationFn: (data: UpdateProfileRequest) => {

            ensureSession();

            return profileService.update(data);

        },

        onMutate: ensureSession,

        onSuccess: async (data, _variables, context) => {

            if (
                !context ||
                getToken() !== context.token
            ) return;

            await queryClient.cancelQueries({
                queryKey: context.queryKey,
                exact: true
            });

            if (getToken() !== context.token) return;

            queryClient.setQueryData(
                context.queryKey,
                data
            );

        }

    });


    // Alterar senha
    const updatePassword = useMutation({

        mutationFn: (data: UpdatePasswordRequest) => {

            ensureSession();

            return profileService.updatePassword(data);

        }

    });


    return {

        profile: isReady
            ? profile.data ?? null
            : null,

        query: profile,

        isReady,

        isLoading:
            isAuthLoading ||
            (isReady && profile.isPending),

        isError:
            session.isError ||
            (isReady && profile.isError),

        updateProfile,

        updatePassword

    };

};