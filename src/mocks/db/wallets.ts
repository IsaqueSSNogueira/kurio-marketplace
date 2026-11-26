import type {
    Wallet,
    CreateWalletRequest,
    UpdateWalletRequest
} from "@/types/wallet.types";

const STORAGE_KEY = "kurio_wallets";

type WalletStorage = Record<string, Wallet[]>;


const readWallets = (): WalletStorage => {

    try {

        return JSON.parse(
            localStorage.getItem(STORAGE_KEY) ?? "{}"
        );

    } catch {

        return {};

    }

};


const saveWallets = (
    userId: string,
    wallets: Wallet[]
) => {

    const storage = readWallets();

    storage[userId] = wallets;

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(storage)
    );

};


export const getWallets = (
    userId: string
): Wallet[] => {

    return readWallets()[userId] ?? [];

};


export const createWallet = (
    userId: string,
    data: CreateWalletRequest
): Wallet => {

    const wallets = getWallets(userId);

    const isPrimary =
        wallets.length === 0 || data.isPrimary;


    if (isPrimary) {

        wallets.forEach(wallet => {
            wallet.isPrimary = false;
        });

    }


    const wallet: Wallet = {

        ...data,

        id: crypto.randomUUID(),

        userId,

        isPrimary

    };


    wallets.push(wallet);

    saveWallets(userId, wallets);

    return wallet;

};


export const updateWallet = (
    userId: string,
    walletId: string,
    data: UpdateWalletRequest
): Wallet | null => {

    const wallets = getWallets(userId);

    const wallet = wallets.find(
        wallet => wallet.id === walletId
    );

    if (!wallet) return null;


    const isPrimary =
        data.isPrimary || wallet.isPrimary;


    if (isPrimary) {

        wallets.forEach(wallet => {
            wallet.isPrimary = false;
        });

    }


    const updatedWallet: Wallet = {

        ...wallet,

        ...data,

        isPrimary

    };


    const updatedWallets = wallets.map(
        wallet => wallet.id === walletId
            ? updatedWallet
            : wallet
    );


    saveWallets(userId, updatedWallets);

    return updatedWallet;

};


export const resetWallets = () => {

    localStorage.removeItem(STORAGE_KEY);

};