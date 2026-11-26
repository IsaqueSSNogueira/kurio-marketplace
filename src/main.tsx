import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";

import App  from "./App";
import { queryClient } from "@/services/queryClient";

import "./index.css";


async function enableMocking() {

    const { worker } = await import("./mocks/browser");

    return worker.start();

}


enableMocking().then(() => {

    createRoot(document.getElementById("root")!).render(

        <StrictMode>

            <QueryClientProvider client={queryClient}>

                <App />

            </QueryClientProvider>

        </StrictMode>

    );

});