import type { CheckoutQuote } from "@/types/order.types";

type CheckoutSummaryProps = {
    quote: CheckoutQuote;
    disabled?: boolean;
    isPurchasing?: boolean;
};

export const CheckoutSummary = ({
    quote,
    disabled = false,
    isPurchasing = false
}: CheckoutSummaryProps) => {

    return (

        <section
            aria-labelledby="checkoutSummaryTitle"
            className="
                w-full min-w-0 rounded-xl
                border border-[#432D21]
                bg-[#251711] p-5
                sm:p-6 lg:rounded-lg
            "
        >

            <h2
                id="checkoutSummaryTitle"
                className="mb-6 text-lg font-bold"
            >
                Seus NFTs
            </h2>

            <div className="flex flex-col gap-5">

                {quote.items.map(item => (

                    <div
                        key={`${item.nftId}-${item.editionId}`}
                        className="
                            grid min-w-0 grid-cols-[64px_minmax(0,1fr)]
                            items-center gap-x-3 gap-y-1
                            sm:grid-cols-[64px_minmax(0,1fr)_auto]
                        "
                    >

                        <img
                            src={item.image}
                            alt={item.name}
                            width={64}
                            height={64}
                            className="
                                row-span-2 size-16 self-start
                                rounded-md object-cover
                                sm:row-span-1
                            "
                        />

                        <div className="min-w-0">

                            <h3 className="
                                text-sm font-bold
                                wrap-break-word
                            ">
                                {item.name}
                            </h3>

                            <p className="text-xs text-[#B18D72]">
                                {item.editionName}
                            </p>

                            <p className="mt-1 text-xs text-[#B18D72]">
                                Quantidade: {item.quantity}
                            </p>

                        </div>

                        <span className="
                            col-start-2 text-sm font-bold
                            text-[#D88B4C] wrap-break-word
                            sm:col-start-auto
                            sm:text-right sm:text-xs
                            sm:text-[#F5F0EC]
                        ">
                            {item.subtotal} ETH
                        </span>

                    </div>

                ))}

            </div>

            <div className="my-6 border-t border-[#654532]" />

            <dl className="flex flex-col gap-4 text-sm">

                <div className="flex justify-between gap-3">

                    <dt className="text-[#B18D72]">
                        Subtotal
                    </dt>

                    <dd className="min-w-0 text-right wrap-break-word">
                        {quote.summary.subtotal} ETH
                    </dd>

                </div>

                <div className="flex justify-between gap-3">

                    <dt className="text-[#B18D72]">
                        Desconto
                    </dt>

                    <dd className="
                        min-w-0 text-right text-[#D88B4C]
                        wrap-break-word
                    ">
                        -{quote.summary.discount} ETH
                    </dd>

                </div>

                <div className="flex justify-between gap-3">

                    <dt className="text-[#B18D72]">
                        Taxa de rede
                    </dt>

                    <dd className="min-w-0 text-right wrap-break-word">
                        {quote.summary.networkFee} ETH
                    </dd>

                </div>

                {quote.coupon && (

                    <div className="
                        flex flex-wrap justify-between
                        gap-3 text-xs
                    ">

                        <dt>Cupom aplicado</dt>

                        <dd className="text-[#D88B4C]">
                            {quote.coupon}
                        </dd>

                    </div>

                )}

                <div className="
                    flex items-center justify-between
                    gap-3 border-t border-[#654532] pt-5
                ">

                    <dt className="font-bold">
                        Total
                    </dt>

                    <dd className="
                        min-w-0 text-right text-lg font-bold
                        text-[#E99A4B] wrap-break-word
                    ">
                        {quote.summary.total} ETH
                    </dd>

                </div>

            </dl>

            <button
                type="submit"
                disabled={disabled || isPurchasing}
                className="
                    mt-7 min-h-14 w-full cursor-pointer
                    rounded-full bg-[#D88B4C]
                    px-4 py-3 text-sm font-bold
                    text-[#17100C]
                    transition-colors hover:bg-[#E99A4B]
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[#D88B4C]
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    lg:min-h-12 lg:rounded-md
                "
            >

                {isPurchasing
                    ? "Processando compra..."
                    : "Confirmar compra"}

            </button>

            <p className="
                mt-3 text-center text-xs
                leading-relaxed text-[#B18D72]
            ">
                Pagamento seguro em ambiente simulado.
            </p>

        </section>

    );

};