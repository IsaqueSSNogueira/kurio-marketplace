import type { CollectorDetails } from "@/types/order.types";


type CollectorFormProps = {

    data: CollectorDetails;

    onChange: (data: CollectorDetails) => void;

    disabled?: boolean;

};


const inputClass =
    "w-full min-h-11 rounded-md border border-[#654532] bg-[#1B120D] px-3 py-2 text-sm text-[#F5F0EC] outline-none focus:border-[#D88B4C] focus:ring-1 focus:ring-[#D88B4C] disabled:opacity-60";


export const CollectorForm = ({
    data,
    onChange,
    disabled = false
}: CollectorFormProps) => {

    return (

        <fieldset
            disabled={disabled}
            className="min-w-0 rounded-lg border border-[#432D21] bg-[#251711] p-5 sm:p-7"
        >

            <legend className="sr-only">
                Perfil do colecionador
            </legend>

            <h2 className="mb-6 text-lg font-bold text-[#F5F0EC]">
                Perfil do colecionador
            </h2>


            <div className="grid gap-5 sm:grid-cols-2">

                <div className="flex flex-col gap-2">

                    <label htmlFor="collectorName" className="text-sm">
                        Nome de exibição *
                    </label>

                    <input
                        id="collectorName"
                        className={inputClass}
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={60}
                        value={data.displayName}
                        onChange={event =>
                            onChange({
                                ...data,
                                displayName: event.target.value
                            })
                        }
                    />

                </div>


                <div className="flex flex-col gap-2">

                    <label htmlFor="collectorEmail" className="text-sm">
                        E-mail *
                    </label>

                    <input
                        id="collectorEmail"
                        className={inputClass}
                        type="email"
                        autoComplete="email"
                        required
                        value={data.email}
                        onChange={event =>
                            onChange({
                                ...data,
                                email: event.target.value
                            })
                        }
                    />

                </div>


                <div className="flex flex-col gap-2 sm:col-span-2">

                    <label htmlFor="collectorObservation" className="text-sm">
                        Observação do colecionador (opcional)
                    </label>

                    <textarea
                        id="collectorObservation"
                        className={`${inputClass} min-h-28 resize-y`}
                        maxLength={500}
                        value={data.observation}
                        onChange={event =>
                            onChange({
                                ...data,
                                observation: event.target.value
                            })
                        }
                    />

                    <span className="text-right text-xs text-[#B18D72]">
                        {data.observation.length}/500
                    </span>

                </div>

            </div>

        </fieldset>

    );

};