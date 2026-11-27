import type { ReactNode } from "react";

import { useRealtime } from "@/hooks/useRealtime";

type Props = {
    children: ReactNode;
};

export const RealtimeProvider = ({ children }: Props) => {

    useRealtime();

    return <>{children}</>;

};