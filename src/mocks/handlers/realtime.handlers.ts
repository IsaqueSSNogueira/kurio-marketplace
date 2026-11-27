import { http, HttpResponse } from "msw";

import { getNFTs, saveNFTs } from "@/mocks/db/nfts";
import { emitNFTUpdated } from "@/mocks/realtime/events";

import Decimal from "decimal.js";

type NFTUpdateRequest = {
    nftId: string;
    editionId: string;
    price?: string;
    availableQuantity?: number;
};

export const realtimeHandlers = [

    http.post("/api/mock/nft/update", async ({ request }) => {

        const data = await request.json() as NFTUpdateRequest;

        const nfts = getNFTs();

        const nft = nfts.find(
            nft => nft.id === data.nftId
        );

        const edition = nft?.editions.find(
            edition => edition.id === data.editionId
        );

        if (!nft || !edition) {

            return HttpResponse.json(
                { message: "NFT ou edição não encontrada." },
                { status: 404 }
            );

        }

        // Validar preço
        if (data.price !== undefined) {

            if (
                typeof data.price !== "string" ||
                !/^\d+(\.\d+)?$/.test(data.price) ||
                new Decimal(data.price).lte(0)
            ) {

                return HttpResponse.json(
                    { message: "Preço inválido." },
                    { status: 400 }
                );

            }

        }

        // Validar estoque
        if (data.availableQuantity !== undefined) {

            if (
                !Number.isSafeInteger(data.availableQuantity) ||
                data.availableQuantity < 0
            ) {

                return HttpResponse.json(
                    { message: "Estoque inválido." },
                    { status: 400 }
                );

            }

        }

        // Atualizar dados
        if (data.price !== undefined) {

            edition.price = data.price;

            if (edition.id === nft.editions[0]?.id) {

                nft.previousPrice = nft.price;
                nft.price = data.price;

            }

        }

        if (data.availableQuantity !== undefined) {

            edition.availableQuantity = data.availableQuantity;

        }

        nft.version += 1;

        saveNFTs(nfts);

        // Emitir evento após persistir
        emitNFTUpdated({

            eventId: `nft:${nft.id}:${nft.version}`,

            nftId: nft.id,

            version: nft.version,

            occurredAt: new Date().toISOString()

        });

        return HttpResponse.json(nft);

    })

];