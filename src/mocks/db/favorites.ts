const STORAGE_KEY = "kurio_favorites";

type FavoritesDatabase = Record<string, string[]>;

const getDatabase = (): FavoritesDatabase => {

    try {

        const data = localStorage.getItem(STORAGE_KEY);

        return data ? JSON.parse(data) : {};

    } catch {

        return {};

    }

};

export const getFavorites = (userId: string): string[] => {

    return getDatabase()[userId] ?? [];

};

export const addFavorite = (
    userId: string,
    nftId: string
): string[] => {

    const database = getDatabase();

    const favorites = database[userId] ?? [];

    database[userId] = [...new Set([...favorites, nftId])];

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(database)
    );

    return database[userId];

};

export const removeFavorite = (
    userId: string,
    nftId: string
): string[] => {

    const database = getDatabase();

    database[userId] = (database[userId] ?? []).filter(
        id => id !== nftId
    );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(database)
    );

    return database[userId];

};

export const resetFavorites = () => {

    localStorage.removeItem(STORAGE_KEY);

};