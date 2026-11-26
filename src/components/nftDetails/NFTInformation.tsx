import { useRef, useState } from "react";
import { Heart } from "lucide-react";
import Decimal from "decimal.js";

import { EditionSelector } from "./EditionSelector";
import { QuantitySelector } from "./QuantitySelector";

import { useCart } from "@/hooks/useCart";
import { getAuthError } from "@/services/authError";

import type { NFT } from "@/types/nft.types";

type NFTInformationProps = {
    nft: NFT;
};

export const NFTInformation = ({
    nft
}: NFTInformationProps) => {

    const {
        items,
        addItem,
        isReady,
        isLoading,
        isError
    } = useCart();

    const purchaseLock = useRef(false);

    const [selectedId, setSelectedId] = useState(
        nft.editions.find(
            edition => edition.availableQuantity > 0
        )?.id ?? nft.editions[0]?.id ?? ""
    );

    const [quantity, setQuantity] = useState(1);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const edition = nft.editions.find(
        edition => edition.id === selectedId
    );


    // Estoque real da edição
    const stock = edition?.availableQuantity ?? 0;


    // Quantidade desta edição presente no carrinho
    const quantityInCart = items.find(
        item =>
            item.nftId === nft.id &&
            item.editionId === selectedId
    )?.quantity ?? 0;


    // Quantidade que ainda pode ser adicionada
    const availableQuantity = Math.max(
        0,
        stock - quantityInCart
    );

    const currentQuantity = Math.min(
        quantity,
        availableQuantity
    );

    const canBuy =
        isReady &&
        !isLoading &&
        !isError &&
        Boolean(edition) &&
        currentQuantity > 0 &&
        !addItem.isPending;

    const price = edition?.price ?? nft.price;

    const total = new Decimal(price)
        .times(currentQuantity)
        .toFixed();


    const handleEditionChange = (id: string) => {

        setSelectedId(id);
        setQuantity(1);
        setError("");
        setSuccess("");

    };


    const handleQuantityChange = (value: number) => {

        setQuantity(value);
        setError("");
        setSuccess("");

    };


    const handleBuy = async () => {

        if (
            !edition ||
            !canBuy ||
            purchaseLock.current
        ) return;

        purchaseLock.current = true;

        setError("");
        setSuccess("");

        try {

            await addItem.mutateAsync({
                nftId: nft.id,
                editionId: edition.id,
                quantity: currentQuantity
            });

            setQuantity(1);

            setSuccess(
                "NFT adicionado ao carrinho com sucesso!"
            );

        } catch (error) {

            setError(getAuthError(error));

        } finally {

            purchaseLock.current = false;

        }

    };


    return (
        <div className="min-w-0 space-y-4 text-[#F5F0EC]">

            <h1 className="text-2xl font-bold lg:text-3xl">
                {nft.name}
            </h1>

            <p className="text-xl font-bold text-[#D88B4C]">
                {price} ETH
            </p>

            <div className="border-t border-[#38271E]" />

            <div className="space-y-2">

                <h2 className="text-sm font-bold">
                    Sobre este NFT:
                </h2>

                <p className="text-sm leading-relaxed text-[#C7AA8B]">
                    {nft.description}
                </p>

            </div>

            <fieldset
                disabled={addItem.isPending}
                className="min-w-0 space-y-4"
            >

                <EditionSelector
                    editions={nft.editions}
                    selectedId={selectedId}
                    onChange={handleEditionChange}
                />

                <div className="
                    flex flex-wrap items-center
                    justify-between gap-4
                ">

                    <fieldset
                        disabled={
                            availableQuantity === 0 ||
                            !isReady ||
                            isLoading ||
                            isError
                        }
                    >

                        <QuantitySelector
                            quantity={currentQuantity}
                            max={availableQuantity}
                            onChange={handleQuantityChange}
                        />

                    </fieldset>

                    <div className="flex flex-wrap gap-2">

                        <button
                            type="button"
                            disabled={!canBuy}
                            onClick={handleBuy}
                            className="
                                min-h-10 cursor-pointer
                                rounded-md bg-[#D88B4C]
                                px-7 text-sm font-bold
                                text-[#17100C]
                                hover:bg-[#E99A4B]
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "
                        >
                            {addItem.isPending
                                ? "ADICIONANDO..."
                                : availableQuantity === 0
                                    ? stock === 0
                                        ? "ESGOTADO"
                                        : "LIMITE ATINGIDO"
                                    : "COMPRAR"
                            }
                        </button>

                        <button
                            type="button"
                            disabled
                            title="Favoritos ainda indisponíveis"
                            className="
                                flex items-center gap-2
                                rounded-md border
                                border-[#D88B4C] px-3
                                text-xs text-[#D88B4C]
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "
                        >
                            <Heart
                                size={17}
                                aria-hidden="true"
                            />

                            Favoritar
                        </button>

                    </div>

                </div>

            </fieldset>


            {/* Disponibilidade */}

            <div
                role="status"
                className="space-y-1 text-xs text-[#C7AA8B]"
            >

                {isLoading ? (

                    <p>Consultando disponibilidade...</p>

                ) : isError ? (

                    <p>Não foi possível consultar o carrinho.</p>

                ) : (

                    <>
                        <p>
                            {stock === 0
                                ? "Edição esgotada"
                                : availableQuantity > 0
                                    ? `${availableQuantity} unidades disponíveis para adicionar`
                                    : "Limite disponível atingido"
                            }
                        </p>

                        {quantityInCart > 0 && (

                            <p className="text-[#D88B4C]">
                                {quantityInCart} unidades no seu carrinho
                            </p>

                        )}
                    </>

                )}

            </div>

            <p className="text-sm text-[#D88B4C]">
                Total: {total} ETH
            </p>

            {error && (

                <p
                    role="alert"
                    className="
                        rounded border border-red-400/30
                        bg-red-400/10 p-3
                        text-xs text-red-300
                    "
                >
                    {error}
                </p>

            )}

            {success && (

                <p
                    role="status"
                    className="
                        rounded border border-green-400/30
                        bg-green-400/10 p-3
                        text-xs text-green-300
                    "
                >
                    {success}
                </p>

            )}

            <div className="
                space-y-3 text-sm text-[#C7AA8B]
            ">

                <p>ID do token: #{nft.id}</p>

                <p>Criador: {nft.creator}</p>

                <p className="capitalize">
                    Rede: {nft.network}
                </p>

            </div>

        </div>
    );

};