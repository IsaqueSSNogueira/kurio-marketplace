import { Link, useParams } from "@tanstack/react-router";
import { CheckCircle, Mail, X } from "lucide-react";

import { useOrders } from "@/hooks/useOrders";
import { useAuth } from "@/hooks/useAuth";


export const ConfirmationPage = () => {

    const { orderId } = useParams({
        from: "/confirmation/$orderId"
    });

    const { user, isLoading } = useAuth();

    const { order, orderQuery } = useOrders(orderId);


    return (

        <main className="flex min-h-screen items-center justify-center bg-[#120D0A] p-4 font-mono text-[#F5F0EC]">

            <section className="relative w-full max-w-[500px] rounded-md border-b-[9px] border-[#D88B4C] bg-[#251711] p-6 sm:p-10">

                <Link
                    to="/"
                    aria-label="Fechar confirmação"
                    className="absolute right-4 top-4 text-[#B18D72] hover:text-white"
                >
                    <X size={22} />
                </Link>


                {isLoading && (
                    <p role="status">Verificando sessão...</p>
                )}


                {!isLoading && !user && (

                    <div className="text-center">

                        <h1 className="mb-4 font-bold">
                            Sessão necessária
                        </h1>

                        <Link
                            to="/checkout"
                            className="text-[#D88B4C]"
                        >
                            Retornar ao pagamento
                        </Link>

                    </div>

                )}


                {user && orderQuery.isPending && (
                    <p role="status">Consultando transação...</p>
                )}


                {user && orderQuery.isError && (

                    <div role="alert">

                        <p>Não foi possível consultar o pedido.</p>

                        <button
                            onClick={() => orderQuery.refetch()}
                            className="mt-4 cursor-pointer text-[#D88B4C]"
                        >
                            Tentar novamente
                        </button>

                    </div>

                )}


                {user && order && order.status !== "confirmed" && (

                    <div className="text-center">

                        <h1 className="mb-4 font-bold">

                            {order.status === "pending"
                                ? "Pagamento em processamento"
                                : "Pagamento recusado"}

                        </h1>

                        <Link
                            to="/checkout"
                            className="text-[#D88B4C]"
                        >
                            Retornar ao pagamento
                        </Link>

                    </div>

                )}


                {user && order?.status === "confirmed" && (

                    <>

                        <div className="mb-7 flex flex-col items-center text-center">

                            <Mail
                                size={48}
                                strokeWidth={1.4}
                                className="mb-4 text-[#D88B4C]"
                                aria-hidden="true"
                            />

                            <h1 className="text-3xl font-bold tracking-widest">
                                THANK YOU
                            </h1>

                            <p className="mt-3 text-sm text-[#D88B4C]">
                                Seus NFTs agora estão na sua carteira!
                            </p>

                        </div>


                        <div className="space-y-3 border-y border-[#654532] py-5 text-xs">

                            <div>
                                <p className="text-[#B18D72]">
                                    ID da transação
                                </p>

                                <p className="mt-1 break-all">
                                    {order.transactionId}
                                </p>
                            </div>

                            <div className="flex justify-between gap-3">

                                <span className="text-[#B18D72]">Data</span>

                                <span>
                                    {new Date(
                                        order.confirmedAt ?? order.updatedAt
                                    ).toLocaleString("pt-BR")}
                                </span>

                            </div>

                            <div className="flex justify-between gap-3">

                                <span className="text-[#B18D72]">Carteira</span>

                                <span>
                                    {order.wallet.address.slice(0, 8)}
                                    ...
                                    {order.wallet.address.slice(-6)}
                                </span>

                            </div>

                        </div>


                        <div className="space-y-4 py-6">

                            {order.items.map(item => (

                                <div
                                    key={`${item.nftId}-${item.editionId}`}
                                    className="flex items-center gap-3"
                                >

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-14 w-14 rounded object-cover"
                                    />

                                    <div className="min-w-0 flex-1">

                                        <h2 className="truncate text-sm font-bold">
                                            {item.name}
                                        </h2>

                                        <p className="text-xs text-[#B18D72]">
                                            {item.editionName} · Qtd: {item.quantity}
                                        </p>

                                    </div>

                                    <span className="text-xs">
                                        {item.subtotal} ETH
                                    </span>

                                </div>

                            ))}

                        </div>


                        <dl className="space-y-3 border-t border-[#654532] pt-5 text-sm">

                            <div className="flex justify-between">
                                <dt>Subtotal</dt>
                                <dd>{order.summary.subtotal} ETH</dd>
                            </div>

                            <div className="flex justify-between">
                                <dt>Desconto</dt>
                                <dd>-{order.summary.discount} ETH</dd>
                            </div>

                            <div className="flex justify-between">
                                <dt>Taxa de rede</dt>
                                <dd>{order.summary.networkFee} ETH</dd>
                            </div>

                            <div className="flex justify-between border-t border-[#654532] pt-4 font-bold text-[#D88B4C]">
                                <dt>Total pago</dt>
                                <dd>{order.summary.total} ETH</dd>
                            </div>

                        </dl>


                        <div className="my-6 flex items-center gap-3 text-xs text-[#B18D72]">

                            <CheckCircle
                                size={20}
                                className="shrink-0 text-green-500"
                            />

                            Transação simulada concluída.
                            Nenhum valor real foi transferido.

                        </div>


                        <Link
                            to="/"
                            className="block w-full rounded-md bg-[#D88B4C] py-3 text-center text-sm font-bold text-[#17100C] hover:bg-[#E99A4B]"
                        >
                            Voltar ao marketplace
                        </Link>

                    </>

                )}

            </section>

        </main>

    );

};