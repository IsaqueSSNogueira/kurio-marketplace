import type {
    NFTCategory,
    NFTNetwork,
    NFTCollection,
    NFTSort,
    NFTFilters
} from "../types/nft.types";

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

const collections: NFTCollection[] = [
    "all",
    "new",
    "trending"
];

const sorts: NFTSort[] = [
    "recent",
    "price-asc",
    "price-desc",
    "popular"
];

function validateOption<T extends string>(
    value: unknown,
    options: T[]
): T | undefined {

    return options.includes(value as T)
        ? value as T
        : undefined;

}

function validatePrice(value: unknown): string | undefined {

    if (
        typeof value !== "string" &&
        typeof value !== "number"
    ) {
        return undefined;
    }

    const price = String(value);

    return /^\d+(\.\d{1,18})?$/.test(price)
        ? price
        : undefined;

}

export const validateCatalogSearch = (
    search: Record<string, unknown>
): NFTFilters => {

    const page = Number(search.page ?? 1);

    return {

        search: typeof search.search === "string"
            ? search.search
            : undefined,

        category: validateOption(search.category, categories),

        network: validateOption(search.network, networks),

        collection:
            validateOption(search.collection, collections) ?? "all",

        sort:
            validateOption(search.sort, sorts) ?? "recent",

        minPrice: validatePrice(search.minPrice),

        maxPrice: validatePrice(search.maxPrice),

        page: Number.isSafeInteger(page) && page > 0
            ? page
            : 1

    };

};