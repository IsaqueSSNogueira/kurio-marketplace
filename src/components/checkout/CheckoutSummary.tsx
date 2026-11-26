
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
            className="min-w-0 rounded-lg border border-[#432D21] bg-[#251711] p-5 sm:p-6"
        >

            <h2
                id="checkoutSummaryTitle"
                className="mb-6 text-lg font-bold"
            >
                Seus NFTs
            </h2>


            <div className="flex flex-col gap-4">

                {quote.items.map(item => (

                    <div
                        key={`${item.nftId}-${item.editionId}`}
                        className="flex min-w-0 items-center gap-3"
                    >

                        <img
                            src={item.image}
                            alt={item.name}
                            className="h-16 w-16 shrink-0 rounded-md object-cover"
                        />


                        <div className="min-w-0 flex-1">

                            <h3 className="truncate text-sm font-bold">
                                {item.name}
                            </h3>

                            <p className="text-xs text-[#B18D72]">
                                {item.editionName}
                            </p>

                            <p className="mt-1 text-xs text-[#B18D72]">
                                Quantidade: {item.quantity}
                            </p>

                        </div>


                        <span className="shrink-0 text-xs font-bold">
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

                    <dd>{quote.summary.subtotal} ETH</dd>

                </div>


                <div className="flex justify-between gap-3">

                    <dt className="text-[#B18D72]">
                        Desconto
                    </dt>

                    <dd className="text-[#D88B4C]">
                        -{quote.summary.discount} ETH
                    </dd>

                </div>


                <div className="flex justify-between gap-3">

                    <dt className="text-[#B18D72]">
                        Taxa de rede
                    </dt>

                    <dd>{quote.summary.networkFee} ETH</dd>

                </div>


                {quote.coupon && (

                    <div className="flex justify-between gap-3 text-xs">

                        <dt>Cupom aplicado</dt>

                        <dd className="text-[#D88B4C]">
                            {quote.coupon}
                        </dd>

                    </div>

                )}


                <div className="flex items-center justify-between gap-3 border-t border-[#654532] pt-5">

                    <dt className="font-bold">
                        Total
                    </dt>

                    <dd className="text-lg font-bold text-[#E99A4B]">
                        {quote.summary.total} ETH
                    </dd>

                </div>

            </dl>


            <button
                type="submit"
                disabled={disabled || isPurchasing}
                className="mt-7 min-h-12 w-full cursor-pointer rounded-md bg-[#D88B4C] px-4 py-3 text-sm font-bold text-[#17100C] transition-colors hover:bg-[#E99A4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88B4C] disabled:cursor-not-allowed disabled:opacity-50"
            >

                {isPurchasing
                    ? "Processando compra..."
                    : "Confirmar compra"}

            </button>


            <p className="mt-3 text-center text-xs text-[#B18D72]">
                Pagamento seguro em ambiente simulado.
            </p>

        </section>

    );

};