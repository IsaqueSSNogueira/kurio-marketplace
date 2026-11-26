import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
    page: number;
    totalPages: number;
    disabled?: boolean;
    onChange: (page: number) => void;
};

const buttonClass = `
    flex h-9 min-w-9 cursor-pointer
    items-center justify-center rounded-sm
    border border-[#654532] px-2 text-sm
    transition-colors
    hover:border-[#D88B4C]
    disabled:cursor-not-allowed
    disabled:opacity-30
`;

export const Pagination = ({
    page,
    totalPages,
    disabled = false,
    onChange
}: PaginationProps) => {

    if (totalPages <= 1) return null;

    const pages = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    );

    return (
        <nav
            aria-label="Paginação do catálogo"
            className="flex flex-wrap justify-end gap-2"
        >

            <button
                type="button"
                aria-label="Página anterior"
                disabled={disabled || page <= 1}
                onClick={() => onChange(page - 1)}
                className={`${buttonClass} text-[#F5F0EC]`}
            >
                <ChevronLeft size={18} />
            </button>

            {pages.map(number => (

                <button
                    key={number}
                    type="button"
                    disabled={disabled}
                    aria-label={`Página ${number}`}
                    aria-current={page === number ? "page" : undefined}
                    onClick={() => onChange(number)}
                    className={`
                        ${buttonClass}
                        ${page === number
                            ? "bg-[#D88B4C] text-[#17100C]"
                            : "text-[#F5F0EC]"
                        }
                    `}
                >
                    {number}
                </button>

            ))}

            <button
                type="button"
                aria-label="Próxima página"
                disabled={disabled || page >= totalPages}
                onClick={() => onChange(page + 1)}
                className={`${buttonClass} text-[#F5F0EC]`}
            >
                <ChevronRight size={18} />
            </button>

        </nav>
    );
};