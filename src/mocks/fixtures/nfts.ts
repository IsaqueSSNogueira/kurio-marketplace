import type {
    NFT,
    NFTCategory,
    NFTNetwork
} from "../../types/nft.types";

import nft1 from "../../assets/nft/nft-1.png";
import nft2 from "../../assets/nft/nft-2.png";
import nft3 from "../../assets/nft/nft-3.png";

const categories: NFTCategory[] = [
    "digital-art",
    "photography",
    "music",
    "3d-art",
    "collectibles",
    "generative",
    "games",
    "memberships",
    "utility"
];

const networks: NFTNetwork[] = [
    "ethereum",
    "polygon",
    "solana"
];

const images = [nft1, nft2, nft3];

const baseNFTs = [
    { name: "Emerald Ape #042", price: "1.19", image: nft1 },
    { name: "Sage Nomad #009", price: "1.69", image: nft2 },
    { name: "Neon Vessel #552", price: "1.99", image: nft3 },
    { name: "Cosmic Bloom #118", price: "1.29", image: nft2 },
    { name: "Violet Nomad #314", price: "1.39", image: nft2 },
    { name: "Ivory Baron #088", price: "1.79", image: nft3 },
    { name: "Golden Beat #207", price: "0.99", image: nft1 },
    { name: "Golden Echo #156", price: "0.79", image: nft1 },
    { name: "Golden Signal #160", price: "0.39", image: nft1 }
];

const additionalNames = [
    "Midnight",
    "Solar",
    "Crystal",
    "Silver",
    "Mystic",
    "Shadow",
    "Digital",
    "Royal",
    "Astral"
];

export const nftFixtures: NFT[] = Array.from(
    { length: 36 },
    (_, index) => {

        const base = baseNFTs[index % baseNFTs.length];

        const id = `nft-${String(index + 1).padStart(3, "0")}`;

        const name = index < 9
            ? base.name
            : `${additionalNames[index % 9]} Ape #${index + 100}`;

        const price = base.price;

        return {
            id,
            name,

            description:
                `${name} é uma obra digital exclusiva da coleção Kurio.`,

            image: index < 9
                ? base.image
                : images[index % images.length],

            category: categories[index % categories.length],

            network: networks[index % networks.length],

            creator: [
                "Studio Kurio",
                "Digital Nomad",
                "Golden Arts"
            ][index % 3],

            price,

            ...(index === 2
                ? { previousPrice: "2.29" }
                : {}
            ),

            editions: [
                {
                    id: `${id}-standard`,
                    name: "Standard",
                    price,
                    availableQuantity: index === 35 ? 0 : 5
                },
                {
                    id: `${id}-limited`,
                    name: "Limited",
                    price: "2.99",
                    availableQuantity: index === 35 ? 0 : 2
                }
            ],

            popularity: 100 - index,

            createdAt: new Date(
                Date.UTC(2026, 0, 31 - index)
            ).toISOString(),

            isNew: index < 12,
            isTrending: index % 3 === 0,

            version: 1
        };
    }
);