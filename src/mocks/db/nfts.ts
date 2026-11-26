import type { NFT } from "../../types/nft.types";
import { nftFixtures } from "../fixtures/nfts";

const STORAGE_KEY = "kurio_nfts";

export const getNFTs = (): NFT[] => {

    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
        return JSON.parse(stored) as NFT[];
    }

    const nfts = structuredClone(nftFixtures);

    saveNFTs(nfts);

    return nfts;
};

export const saveNFTs = (nfts: NFT[]) => {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(nfts)
    );

};

export const getNFTById = (id: string) => {

    return getNFTs().find(nft => nft.id === id);

};

export const resetNFTs = () => {

    saveNFTs(structuredClone(nftFixtures));

};