import {
    createRootRoute,
    createRoute,
    createRouter,
    Outlet,
    Link
} from "@tanstack/react-router";

import { HomePage } from "@/pages/homePage/HomePage";

import { NFTDetailsPage } from "@/pages/marketplace/NFTDetailsPage/NFTDetailsPage";
import { CartPage } from "@/pages/marketplace/CartPage/CartPage";
import { CheckoutPage } from "@/pages/marketplace/CheckoutPage/CheckoutPage";
import { ConfirmationPage } from "@/pages/marketplace/ConfirmationPage/ConfirmationPage";

import { ProfilePage } from "@/pages/account/ProfilePage/ProfilePage";
import { WalletsPage } from "@/pages/account/WalletsPage/WalletsPage";
import { FavoritesPage } from "@/pages/account/FavoritesPage/FavoritesPage";

import { validateCatalogSearch } from "./catalogSearch";

const rootRoute = createRootRoute({

    component: () => <Outlet />,

    notFoundComponent: () => (

        <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[#120D0A] font-mono text-[#F5F0EC]">

            <h1 className="text-2xl font-bold">
                Página não encontrada
            </h1>

            <Link to="/" className="text-[#D88B4C]">
                Voltar ao início
            </Link>

        </div>

    )

});

export const homeRoute = createRoute({

    getParentRoute: () => rootRoute,
    path: "/",
    validateSearch: validateCatalogSearch,
    component: HomePage

});

export const nftDetailsRoute = createRoute({

    getParentRoute: () => rootRoute,
    path: "/nft/$nftId",
    component: NFTDetailsPage

});

export const cartRoute = createRoute({

    getParentRoute: () => rootRoute,
    path: "/cart",
    component: CartPage

});

export const checkoutRoute = createRoute({

    getParentRoute: () => rootRoute,
    path: "/checkout",
    component: CheckoutPage

});

export const confirmationRoute = createRoute({

    getParentRoute: () => rootRoute,
    path: "/confirmation/$orderId",
    component: ConfirmationPage

});

export const profileRoute = createRoute({

    getParentRoute: () => rootRoute,
    path: "/profile",
    component: ProfilePage

});

export const walletsRoute = createRoute({

    getParentRoute: () => rootRoute,
    path: "/wallets",
    component: WalletsPage

});

export const favoritesRoute = createRoute({

    getParentRoute: () => rootRoute,
    path: "/favorites",
    component: FavoritesPage

});

const routeTree = rootRoute.addChildren([

    homeRoute,
    nftDetailsRoute,
    cartRoute,
    checkoutRoute,
    confirmationRoute,
    profileRoute,
    walletsRoute,
    favoritesRoute

]);

export const router = createRouter({

    routeTree

});

declare module "@tanstack/react-router" {

    interface Register {

        router: typeof router;

    }

}