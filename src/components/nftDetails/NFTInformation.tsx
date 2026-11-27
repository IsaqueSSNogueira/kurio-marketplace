import { useRef, useState } from "react";
import Decimal from "decimal.js";

import { EditionSelector } from "./EditionSelector";
import { QuantitySelector } from "./QuantitySelector";

import { FavoriteButton } from "@/components/favorites/FavoriteButton";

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

    const stock = edition?.availableQuantity ?? 0;

    const quantityInCart = items.find(
        item =>
            item.nftId === nft.id &&
            item.editionId === selectedId
    )?.quantity ?? 0;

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
        <div className="
            w-full min-w-0 space-y-5
            text-[#F5F0EC] lg:space-y-4
        ">

            <div className="space-y-2">

                <h1 className="
                    text-2xl font-bold leading-tight
                    wrap-break-word
                    sm:text-3xl lg:text-3xl
                ">
                    {nft.name}
                </h1>

                <p className="
                    text-xl font-bold text-[#D88B4C]
                    wrap-break-word sm:text-2xl
                ">
                    {price} ETH
                </p>

            </div>

            <div className="border-t border-[#38271E]" />

            <div className="space-y-2">

                <h2 className="text-sm font-bold">
                    Sobre este NFT:
                </h2>

                <p className="
                    text-sm leading-relaxed
                    text-[#C7AA8B] wrap-break-word
                ">
                    {nft.description}
                </p>

            </div>

            <fieldset
                disabled={addItem.isPending}
                className="min-w-0 space-y-5"
            >

                <legend className="sr-only">
                    Opções de compra
                </legend>

                <EditionSelector
                    editions={nft.editions}
                    selectedId={selectedId}
                    onChange={handleEditionChange}
                />

                <div className="
                    flex min-w-0 flex-col gap-4
                    sm:flex-row sm:flex-wrap
                    sm:items-center sm:justify-between
                ">

                    <fieldset
                        className="min-w-0"
                        disabled={
                            availableQuantity === 0 ||
                            !isReady ||
                            isLoading ||
                            isError
                        }
                    >

                        <legend className="sr-only">
                            Quantidade do NFT
                        </legend>

                        <QuantitySelector
                            quantity={currentQuantity}
                            max={availableQuantity}
                            onChange={handleQuantityChange}
                        />

                    </fieldset>

                    <div className="
                        flex w-full min-w-0
                        items-center gap-3
                        sm:w-auto sm:flex-wrap
                    ">

                        <button
                            type="button"
                            disabled={!canBuy}
                            onClick={handleBuy}
                            className="
                                min-h-12 min-w-0 flex-1
                                cursor-pointer rounded-md
                                bg-[#D88B4C] px-4 py-2
                                text-sm font-bold text-[#17100C]
                                transition-colors
                                hover:bg-[#E99A4B]
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-[#D88B4C]
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                                sm:min-h-10 sm:flex-none sm:px-7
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

                        <FavoriteButton
                            nftId={nft.id}
                            className="
                                !rounded-md shrink-0
                                min-h-12 min-w-12
                                border border-[#D88B4C]
                                sm:min-h-10 sm:min-w-10
                            "
                        />

                    </div>

                </div>

            </fieldset>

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

            <p className="
                text-sm font-bold text-[#D88B4C]
                wrap-break-word
            ">
                Total: {total} ETH
            </p>

            {error && (

                <p
                    role="alert"
                    className="
                        rounded border border-red-400/30
                        bg-red-400/10 p-3 text-xs text-red-300
                        wrap-break-word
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
                        bg-green-400/10 p-3 text-xs text-green-300
                    "
                >
                    {success}
                </p>

            )}

            <div className="
                space-y-3 border-t border-[#38271E]
                pt-4 text-sm text-[#C7AA8B]
                wrap-break-word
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