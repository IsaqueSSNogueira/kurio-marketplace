import {
    LoaderCircle,
    CircleCheck,
    CircleX
} from "lucide-react";

import type { Order } from "@/types/order.types";


type PaymentStatusProps = {

    order: Order;

    onContinue: () => void;

};


export const PaymentStatus = ({
    order,
    onContinue
}: PaymentStatusProps) => {

    return (

        <section
            aria-live="polite"
            className="mx-auto flex min-h-80 max-w-lg flex-col items-center justify-center gap-5 rounded-lg border border-[#654532] bg-[#251711] p-8 text-center"
        >

            {order.status === "pending" && (

                <>

                    <LoaderCircle
                        size={48}
                        className="animate-spin text-[#D88B4C] motion-reduce:animate-none"
                        aria-hidden="true"
                    />

                    <h2 className="text-xl font-bold">
                        Processando pagamento
                    </h2>

                    <p className="text-sm text-[#B18D72]">
                        Aguarde enquanto verificamos sua transação.
                    </p>

                </>

            )}


            {order.status === "confirmed" && (

                <>

                    <CircleCheck
                        size={48}
                        className="text-green-500"
                        aria-hidden="true"
                    />

                    <h2 className="text-xl font-bold">
                        Pagamento confirmado!
                    </h2>

                </>

            )}


            {order.status === "refused" && (

                <>

                    <CircleX
                        size={48}
                        className="text-red-400"
                        aria-hidden="true"
                    />

                    <h2 className="text-xl font-bold">
                        Pagamento recusado
                    </h2>

                    <p className="text-sm text-[#B18D72]">
                        {order.failureReason}
                    </p>

                    <p className="text-xs">
                        Seus NFTs permanecem no carrinho.
                    </p>

                    <button
                        type="button"
                        onClick={onContinue}
                        className="cursor-pointer rounded-md bg-[#D88B4C] px-6 py-3 text-sm font-bold text-[#17100C]"
                    >
                        Tentar novamente
                    </button>

                </>

            )}

        </section>

    );

};