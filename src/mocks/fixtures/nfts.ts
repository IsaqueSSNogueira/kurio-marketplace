import type {
    NFT,
    NFTCategory,
    NFTNetwork
} from "../../types/nft.types";

const imageAssets = import.meta.glob<string>(
    "../../assets/nft/nft-*.png",
    {
        eager: true,
        import: "default"
    }
);

const images = Array.from(
    { length: 39 },
    (_, index) => {

        const path = `../../assets/nft/nft-${index + 1}.png`;
        const image = imageAssets[path];

        if (!image) {
            throw new Error(`Imagem NFT não encontrada: ${path}`);
        }

        return image;
    }
);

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

const baseNFTs = [
    { name: "Emerald Ape #042", price: "1.19" },
    { name: "Sage Nomad #009", price: "1.69" },
    { name: "Neon Vessel #552", price: "1.99" },
    { name: "Cosmic Bloom #118", price: "1.29" },
    { name: "Violet Nomad #314", price: "1.39" },
    { name: "Ivory Baron #088", price: "1.79" },
    { name: "Golden Beat #207", price: "0.99" },
    { name: "Golden Echo #156", price: "0.79" },
    { name: "Golden Signal #160", price: "0.39" }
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
    { length: images.length },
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

            image: images[index],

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