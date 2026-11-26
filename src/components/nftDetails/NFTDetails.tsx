import type { NFT } from "../../types/nft.types";

type NFTDetailsProps = {
    nft: NFT;
};

export const NFTDetails = ({ nft }: NFTDetailsProps) => {

    return (
        <section className="space-y-5">

            <div className="
                flex flex-wrap gap-6
                border-b border-[#38271E]
            ">

                <h2 className="
                    border-b-2 border-[#D88B4C]
                    pb-3 text-sm font-bold
                    text-[#D88B4C]
                ">
                    Detalhes do NFT
                </h2>

                <span
                    aria-disabled="true"
                    title="Avaliações indisponíveis"
                    className="text-sm text-[#C7AA8B]/60"
                >
                    Avaliações de colecionadores
                </span>

            </div>

            <div className="
                space-y-5 text-sm
                leading-relaxed text-[#C7AA8B]
            ">

                <p>{nft.description}</p>

                <div>
                    <h3 className="font-bold text-[#F5F0EC]">
                        Rede:
                    </h3>

                    <p className="capitalize">
                        {nft.network}
                    </p>
                </div>

                <div>
                    <h3 className="font-bold text-[#F5F0EC]">
                        Criador:
                    </h3>

                    <p>{nft.creator}</p>
                </div>

                <div>
                    <h3 className="font-bold text-[#F5F0EC]">
                        Categoria:
                    </h3>

                    <p>{nft.category}</p>
                </div>

                <p className="text-xs">
                    Os dados e transações deste marketplace
                    são simulados para fins de demonstração.
                </p>

            </div>

        </section>
    );
};