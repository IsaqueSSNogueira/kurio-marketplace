
import {
    createRootRoute,
    createRoute,
    createRouter,
    Outlet,
    Link
} from "@tanstack/react-router";

import { HomePage } from "../pages/homePage/HomePage";
import { NFTDetailsPage } from "@/pages/marketplace/NFTDetailsPage/NFTDetailsPage";
import { validateCatalogSearch } from "./catalogSearch";

// Rota raiz
const rootRoute = createRootRoute({

    component: () => <Outlet />,

    notFoundComponent: () => (
        <div className="
            flex min-h-screen flex-col items-center
            justify-center gap-5 bg-[#120D0A]
            text-[#F5F0EC]
        ">
            <h1 className="text-2xl font-bold">
                Página não encontrada
            </h1>

            <Link
                to="/"
                className="text-[#D88B4C] underline"
            >
                Voltar ao início
            </Link>
        </div>
    )

});

// Página inicial
export const homeRoute = createRoute({

    getParentRoute: () => rootRoute,

    path: "/",

    validateSearch: validateCatalogSearch,

    component: HomePage

});

// Página de detalhes do NFT
export const nftDetailsRoute = createRoute({

    getParentRoute: () => rootRoute,

    path: "/nft/$nftId",

    component: NFTDetailsPage

});

// Árvore de rotas
const routeTree = rootRoute.addChildren([
    homeRoute,
    nftDetailsRoute
]);

// Inicialização do Router
export const router = createRouter({
    routeTree
});

// Tipagem do Router
declare module "@tanstack/react-router" {

    interface Register {
        router: typeof router;
    }

}