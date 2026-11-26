export type NFTCategory =
    | "digital-art"
    | "photography"
    | "music"
    | "3d-art"
    | "collectibles"
    | "generative"
    | "games"
    | "memberships"
    | "utility";

export type NFTNetwork =
    | "ethereum"
    | "polygon"
    | "solana";

export type NFTSort =
    | "recent"
    | "price-asc"
    | "price-desc"
    | "popular";

export type NFTCollection =
    | "all"
    | "new"
    | "trending";

export type NFTEdition = {
    id: string;
    name: string;
    price: string;
    availableQuantity: number;
};

export type NFT = {
    id: string;
    name: string;
    description: string;

    image: string;
    category: NFTCategory;
    network: NFTNetwork;

    creator: string;

    price: string;
    previousPrice?: string;

    editions: NFTEdition[];

    popularity: number;
    createdAt: string;
    isNew: boolean;
    isTrending: boolean;

    version: number;
};

export type NFTFilters = {
    search?: string;
    category?: NFTCategory;
    network?: NFTNetwork;

    minPrice?: string;
    maxPrice?: string;

    collection?: NFTCollection;
    sort?: NFTSort;

    page?: number;
    limit?: number;
};

export type NFTListResponse = {
    items: NFT[];

    total: number;
    page: number;
    limit: number;
    totalPages: number;

    facets: {
        categories: Record<NFTCategory, number>;
        networks: Record<NFTNetwork, number>;
    };
};