import { http, HttpResponse } from "msw";

import { expireSession } from "@/mocks/db/sessions";

import {
    getScenario,
    updateScenario
} from "@/mocks/scenarios/scenarioState";

import type {
    MockScenario
} from "@/mocks/scenarios/scenarioState";

import {
    resetMockData
} from "@/mocks/scenarios/resetMockData";


export const scenarioHandlers = [

    // Consultar cenário atual
    http.get("/api/mock/scenario", () => {

        return HttpResponse.json(
            getScenario()
        );

    }),


    // Configurar cenário
    http.post(
        "/api/mock/scenario",
        async ({ request }) => {

            const body = await request.json().catch(
                () => null
            );


            if (
                !body ||
                typeof body !== "object" ||
                Array.isArray(body)
            ) {

                return HttpResponse.json(

                    { message: "Cenário inválido." },

                    { status: 400 }

                );

            }


            const data = body as Record<string, unknown>;

            const changes: Partial<MockScenario> = {};


            if ("payment" in data) {

                if (
                    data.payment !== "confirmed" &&
                    data.payment !== "refused"
                ) {

                    return HttpResponse.json(
                        { message: "Pagamento inválido." },
                        { status: 400 }
                    );

                }

                changes.payment = data.payment;

            }


            if ("latency" in data) {

                if (
                    typeof data.latency !== "number" ||
                    !Number.isInteger(data.latency) ||
                    data.latency < 0 ||
                    data.latency > 30000
                ) {

                    return HttpResponse.json(
                        { message: "Latência inválida." },
                        { status: 400 }
                    );

                }

                changes.latency = data.latency;

            }


            if ("failNextRequest" in data) {

                if (
                    data.failNextRequest !== null &&
                    (
                        typeof data.failNextRequest !== "number" ||
                        !Number.isInteger(data.failNextRequest) ||
                        data.failNextRequest < 400 ||
                        data.failNextRequest > 599
                    )
                ) {

                    return HttpResponse.json(
                        { message: "Status HTTP inválido." },
                        { status: 400 }
                    );

                }

                changes.failNextRequest =
                    data.failNextRequest;

            }


            if ("timeoutAfterOrder" in data) {

                if (typeof data.timeoutAfterOrder !== "boolean") {

                    return HttpResponse.json(
                        { message: "Timeout inválido." },
                        { status: 400 }
                    );

                }

                changes.timeoutAfterOrder =
                    data.timeoutAfterOrder;

            }


            return HttpResponse.json(
                updateScenario(changes)
            );

        }
    ),


    // Expirar sessão
    http.post("/api/mock/session/expire", () => {

        expireSession();

        return HttpResponse.json({

            message: "Sessão expirada."

        });

    }),


    // Restaurar os dados iniciais
    http.post("/api/mock/reset", async () => {

        await resetMockData();

        return HttpResponse.json({

            message: "Ambiente restaurado."

        });

    })

];