import { isAxiosError } from "axios";
import type { ApiError } from "../types/auth.types";

export const getAuthError = (error: unknown): string => {
    if (isAxiosError<ApiError>(error)) {
        return error.response?.data?.message
            || "Não foi possível conectar. Tente novamente.";
    }

    return "Não foi possível concluir a operação. Tente novamente.";
};