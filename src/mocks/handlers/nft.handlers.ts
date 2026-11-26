import { http, HttpResponse, delay } from "msw";
import Decimal from "decimal.js";

import { getNFTs, getNFTById } from "../db/nfts";

import type {
    NFTCategory,
    NFTNetwork,
    NFTListResponse
} from "../../types/nft.types";

export const nftHandlers = [

    // Listagem do catálogo
    http.get("/api/nfts", async ({ request }) => {

        await delay(400);

        const url = new URL(request.url);
        const params = url.searchParams;

        const search = params.get("search")?.trim().toLowerCase();
        const category = params.get("category");
        const network = params.get("network");

        const minPrice = params.get("minPrice");
        const maxPrice = params.get("maxPrice");

        const collection = params.get("collection") ?? "all";
        const sort = params.get("sort") ?? "recent";

        const page = Number(params.get("page") ?? 1);
        const limit = Number(params.get("limit") ?? 9);

        if (
            !Number.isSafeInteger(page) ||
            !Number.isSafeInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            return HttpResponse.json(
                { message: "Paginação inválida." },
                { status: 400 }
            );
        }

        // Validação da faixa de preço
        try {

            for (const value of [minPrice, maxPrice]) {

                if (value !== null) {

                    const price = new Decimal(value);

                    if (!price.isFinite() || price.isNegative()) {
                        throw new Error("Preço inválido");
                    }
                }
            }

            if (
                minPrice !== null &&
                maxPrice !== null &&
                new Decimal(minPrice).greaterThan(maxPrice)
            ) {
                throw new Error("Faixa inválida");
            }

        } catch {

            return HttpResponse.json(
                { message: "Faixa de preço inválida." },
                { status: 400 }
            );

        }

        const allNFTs = getNFTs();

        let items = [...allNFTs];

        // Pesquisa
        if (search) {

            items = items.filter(nft =>
                nft.name.toLowerCase().includes(search) ||
                nft.creator.toLowerCase().includes(search)
            );

        }

        // Categoria
        if (category) {

            items = items.filter(nft =>
                nft.category === category
            );

        }

        // Rede
        if (network) {

            items = items.filter(nft =>
                nft.network === network
            );

        }

        // Preço mínimo
        if (minPrice !== null) {

            items = items.filter(nft =>
                new Decimal(nft.price)
                    .greaterThanOrEqualTo(minPrice)
            );

        }

        // Preço máximo
        if (maxPrice !== null) {

            items = items.filter(nft =>
                new Decimal(nft.price)
                    .lessThanOrEqualTo(maxPrice)
            );

        }

        // Coleções
        if (collection === "new") {
            items = items.filter(nft => nft.isNew);
        }

        if (collection === "trending") {
            items = items.filter(nft => nft.isTrending);
        }

        // Ordenação
        switch (sort) {

            case "price-asc":
                items.sort((a, b) =>
                    new Decimal(a.price).comparedTo(b.price)
                );
                break;

            case "price-desc":
                items.sort((a, b) =>
                    new Decimal(b.price).comparedTo(a.price)
                );
                break;

            case "popular":
                items.sort((a, b) =>
                    b.popularity - a.popularity
                );
                break;

            default:
                items.sort((a, b) =>
                    b.createdAt.localeCompare(a.createdAt)
                );
        }

        // Contagem das categorias e redes
        const categories: Record<NFTCategory, number> = {
            "digital-art": 0,
            "photography": 0,
            "music": 0,
            "3d-art": 0,
            "collectibles": 0,
            "generative": 0,
            "games": 0,
            "memberships": 0,
            "utility": 0
        };

        const networks: Record<NFTNetwork, number> = {
            ethereum: 0,
            polygon: 0,
            solana: 0
        };

        allNFTs.forEach(nft => {
            categories[nft.category]++;
            networks[nft.network]++;
        });

        // Paginação
        const total = items.length;
        const totalPages = Math.ceil(total / limit);

        const start = (page - 1) * limit;

        const response: NFTListResponse = {

            items: items.slice(start, start + limit),

            total,
            page,
            limit,
            totalPages,

            facets: {
                categories,
                networks
            }

        };

        return HttpResponse.json(response);

    }),

    // Consulta individual
    http.get("/api/nfts/:id", async ({ params }) => {

        await delay(300);

        const nft = getNFTById(String(params.id));

        if (!nft) {

            return HttpResponse.json(
                { message: "NFT não encontrado." },
                { status: 404 }
            );

        }

        return HttpResponse.json(nft);

    })

];