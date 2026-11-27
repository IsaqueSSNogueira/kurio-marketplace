import { resetUsers } from "@/mocks/db/users";
import { resetNFTs } from "@/mocks/db/nfts";
import { resetCarts } from "@/mocks/db/cart";
import { resetProfiles } from "@/mocks/db/profiles";
import { resetWallets } from "@/mocks/db/wallets";
import { resetOrders } from "@/mocks/db/orders";
import { resetFavorites } from "@/mocks/db/favorites";
import { clearSession } from "@/mocks/db/sessions";

import {
    clearScheduledOrders
} from "@/mocks/utils/paymentScheduler";

import { resetScenario } from "./scenarioState";


export const resetMockData = async () => {

    clearScheduledOrders();

    clearSession();


    // Remover tentativas de pagamento persistidas
    Object.keys(localStorage)

        .filter(key =>
            key.startsWith("kurio_checkout_attempt_")
        )

        .forEach(key => {

            localStorage.removeItem(key);

        });


    localStorage.removeItem("kurio_auth_token");


    await resetUsers();

    resetNFTs();

    resetCarts();

    resetProfiles();

    resetWallets();

    resetOrders();

    resetFavorites();

    resetScenario();

};