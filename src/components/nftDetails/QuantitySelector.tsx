import { Minus, Plus } from "lucide-react";

type QuantitySelectorProps = {
    quantity: number;
    max: number;
    onChange: (quantity: number) => void;
};

const buttonClass = `
    flex h-10 w-8 cursor-pointer
    items-center justify-center
    rounded-full bg-[#D88B4C]
    text-[#17100C] hover:bg-[#E99A4B]
    disabled:cursor-not-allowed
    disabled:opacity-40
`;

export const QuantitySelector = ({
    quantity,
    max,
    onChange
}: QuantitySelectorProps) => {

    return (
        <div
            role="group"
            aria-label="Quantidade"
            className="flex items-center gap-3"
        >

            <button
                type="button"
                aria-label="Diminuir quantidade"
                disabled={quantity <= 1}
                onClick={() => onChange(quantity - 1)}
                className={buttonClass}
            >
                <Minus size={19} />
            </button>

            <span
                aria-live="polite"
                className="min-w-4 text-center"
            >
                {quantity}
            </span>

            <button
                type="button"
                aria-label="Aumentar quantidade"
                disabled={quantity >= max}
                onClick={() => onChange(quantity + 1)}
                className={buttonClass}
            >
                <Plus size={19} />
            </button>

        </div>
    );
};