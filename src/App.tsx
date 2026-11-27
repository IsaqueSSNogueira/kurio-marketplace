import { RouterProvider } from "@tanstack/react-router";

import { RealtimeProvider } from "@/components/realtime/RealtimeProvider";

import { router } from "./router";


function App() {

    return (

        <RealtimeProvider>
            <RouterProvider router={router} />
        </RealtimeProvider>

    );

}

export default App;