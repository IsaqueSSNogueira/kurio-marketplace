import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { walletService } from "@/services/wallet.service";
import { getToken } from "@/services/token";
import { useAuth } from "./useAuth";

import type {
    CreateWalletRequest,
    UpdateWalletRequest
} from "@/types/wallet.types";


type UpdateWalletData = {

    walletId: string;

    data: UpdateWalletRequest;

};


export const walletKeys = {

    all: ["wallets"] as const,

    owner: (
        userId: string,
        token: string | null
    ) => [
        "wallets",
        userId,
        token
    ] as const

};


export const useWallets = () => {

    const queryClient = useQueryClient();

    const {
        user,
        isLoading: isAuthLoading,
        isAuthChanging,
        session
    } = useAuth();

    const token = getToken();

    const queryKey = walletKeys.owner(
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


    // Consultar carteiras
    const wallets = useQuery({

        queryKey,

        queryFn: ({ signal }) =>
            walletService.get(signal),

        enabled: isReady,

        staleTime: 30000

    });


    // Sincronizar carteiras após alterações
    const syncWallets = async (
        context: ReturnType<typeof ensureSession> | undefined
    ) => {

        if (
            !context ||
            getToken() !== context.token
        ) return;


        await queryClient.cancelQueries({

            queryKey: context.queryKey,

            exact: true

        });


        if (getToken() !== context.token) return;


        await queryClient.invalidateQueries({

            queryKey: context.queryKey,

            exact: true

        });

    };


    // Cadastrar carteira
    const createWallet = useMutation({

        mutationFn: (data: CreateWalletRequest) => {

            ensureSession();

            return walletService.create(data);

        },

        onMutate: ensureSession,

        onSuccess: async (_data, _variables, context) => {

            await syncWallets(context);

        }

    });


    // Atualizar carteira
    const updateWallet = useMutation({

        mutationFn: ({
            walletId,
            data
        }: UpdateWalletData) => {

            ensureSession();

            return walletService.update(
                walletId,
                data
            );

        },

        onMutate: ensureSession,

        onSuccess: async (_data, _variables, context) => {

            await syncWallets(context);

        }

    });


    const items = isReady
        ? wallets.data ?? []
        : [];


    return {

        wallets: items,

        primaryWallet:
            items.find(wallet => wallet.isPrimary) ?? null,

        query: wallets,

        isReady,

        isLoading:
            isAuthLoading ||
            (isReady && wallets.isPending),

        isError:
            session.isError ||
            (isReady && wallets.isError),

        isUpdating:
            createWallet.isPending ||
            updateWallet.isPending,

        createWallet,

        updateWallet

    };

};