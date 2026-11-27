export type MockScenario = {

    latency: number;

    payment: "confirmed" | "refused";

    failNextRequest: number | null;

    timeoutAfterOrder: boolean;

};


const DEFAULT_SCENARIO: MockScenario = {

    latency: 0,

    payment: "confirmed",

    failNextRequest: null,

    timeoutAfterOrder: false

};


let scenario: MockScenario = {
    ...DEFAULT_SCENARIO
};


export const getScenario = () => {

    return { ...scenario };

};


export const updateScenario = (
    changes: Partial<MockScenario>
) => {

    scenario = {

        ...scenario,

        ...changes

    };

    localStorage.setItem(
        "kurio_payment_scenario",
        scenario.payment
    );

    return getScenario();

};


export const consumeRequestFailure = () => {

    const status = scenario.failNextRequest;

    scenario.failNextRequest = null;

    return status;

};


export const consumeOrderTimeout = () => {

    const timeout = scenario.timeoutAfterOrder;

    scenario.timeoutAfterOrder = false;

    return timeout;

};


export const resetScenario = () => {

    scenario = { ...DEFAULT_SCENARIO };

    localStorage.removeItem("kurio_payment_scenario");

};