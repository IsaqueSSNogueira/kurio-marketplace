import { useEffect, useRef, useState } from "react";

import { useQueryClient } from "@tanstack/react-query";

import { socket } from "@/services/socket";
import { getToken } from "@/services/token";

import { useAuth } from "@/hooks/useAuth";

import type {
    NFTUpdatedEvent,
    OrderUpdatedEvent
} from "@/types/realtime.types";


export const useRealtime = () => {

    const queryClient = useQueryClient();

    const { user, isAuthChanging } = useAuth();

    const userId = user?.id;

    const token = userId ? getToken() : null;

    const versions = useRef(new Map<string, number>());

    const [isConnected, setIsConnected] = useState(false);


    useEffect(() => {

        if (isAuthChanging) return;

        versions.current.clear();


        const invalidateNFTs = () => {

            void queryClient.invalidateQueries({
                queryKey: ["nfts"]
            });

        };


        const invalidateCart = () => {

            void queryClient.invalidateQueries({
                queryKey: ["cart"]
            });

        };


        const invalidateOrders = () => {

            if (!userId || !token || getToken() !== token) {
                return;
            }

            void queryClient.invalidateQueries({
                queryKey: ["orders", userId, token]
            });

        };


        const acceptEvent = (
            resource: string,
            version: number
        ) => {

            const previousVersion =
                versions.current.get(resource) ?? -1;

            if (version <= previousVersion) {

                return false;

            }

            versions.current.set(resource, version);

            return true;

        };


        const handleConnect = () => {

            setIsConnected(true);

            socket.emit(
                "session.subscribe",
                token ?? ""
            );

            invalidateNFTs();

            invalidateCart();

            invalidateOrders();

            console.info("[Socket.IO] Conectado");

        };


        const handleDisconnect = () => {

            setIsConnected(false);

            console.info("[Socket.IO] Desconectado");

        };


        const handleError = (error: Error) => {

            console.error(
                "[Socket.IO] Erro:",
                error.message
            );

        };


        const handleNFTUpdated = (event: NFTUpdatedEvent) => {

            if (
                !acceptEvent(
                    `nft:${event.nftId}`,
                    event.version
                )
            ) return;


            console.info("[Socket.IO] nft.updated", event);

            invalidateNFTs();

            invalidateCart();

        };


        const handleOrderUpdated = (event: OrderUpdatedEvent) => {

            if (
                !userId ||
                !token ||
                getToken() !== token ||
                event.userId !== userId
            ) return;


            if (
                !acceptEvent(
                    `order:${event.orderId}`,
                    event.version
                )
            ) return;


            console.info("[Socket.IO] order.updated", event);

            invalidateOrders();

            invalidateCart();

        };


        socket.on("connect", handleConnect);

        socket.on("disconnect", handleDisconnect);

        socket.on("connect_error", handleError);

        socket.on("nft.updated", handleNFTUpdated);

        socket.on("order.updated", handleOrderUpdated);


        socket.connect();


        return () => {

            socket.off("connect", handleConnect);

            socket.off("disconnect", handleDisconnect);

            socket.off("connect_error", handleError);

            socket.off("nft.updated", handleNFTUpdated);

            socket.off("order.updated", handleOrderUpdated);

            socket.disconnect();

            setIsConnected(false);

        };

    }, [
        queryClient,
        userId,
        token,
        isAuthChanging
    ]);


    return {

        isConnected

    };

};