import type { NFTEdition } from "../../types/nft.types";

type EditionSelectorProps = {
    editions: NFTEdition[];
    selectedId: string;
    onChange: (id: string) => void;
};

export const EditionSelector = ({
    editions,
    selectedId,
    onChange
}: EditionSelectorProps) => {

    return (
        <div className="space-y-2">

            <h3 className="text-sm font-bold">
                Edição:
            </h3>

            <div
                role="group"
                aria-label="Selecionar edição"
                className="flex flex-wrap gap-2"
            >

                {editions.map(edition => (

                    <button
                        key={edition.id}
                        type="button"
                        disabled={edition.availableQuantity === 0}
                        aria-pressed={selectedId === edition.id}
                        onClick={() => onChange(edition.id)}
                        className={`
                            cursor-pointer rounded-full
                            border px-3 py-1 text-xs
                            disabled:cursor-not-allowed
                            disabled:opacity-30
                            ${selectedId === edition.id
                                ? "border-[#D88B4C] text-[#D88B4C]"
                                : "border-[#654532] text-[#C7AA8B]"
                            }
                        `}
                    >
                        {edition.name}
                    </button>

                ))}

            </div>

        </div>
    );
};