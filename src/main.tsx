import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/services/queryClient";

import "./index.css";


async function bootstrap() {

    // Inicializar MSW antes de importar a aplicação
    const { worker } = await import("./mocks/browser");

    await worker.start();


    // Importar a aplicação após iniciar o MSW
    const { default: App } = await import("./App");


    createRoot(document.getElementById("root")!).render(

        <StrictMode>

            <QueryClientProvider client={queryClient}>

                <App />

            </QueryClientProvider>

        </StrictMode>

    );

}

void bootstrap();