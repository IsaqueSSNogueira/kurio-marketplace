import type { NFTNetwork } from "./nft.types";

export type WalletProvider =
    | "walletconnect"
    | "metamask"
    | "coinbase";

export type Wallet = {
    id: string;
    userId: string;
    name: string;
    address: string;
    network: NFTNetwork;
    provider: WalletProvider;
    ens: string;
    isPrimary: boolean;
};

export type CreateWalletRequest = {
    name: string;
    address: string;
    network: NFTNetwork;
    provider: WalletProvider;
    ens: string;
    isPrimary: boolean;
};

export type UpdateWalletRequest = CreateWalletRequest;