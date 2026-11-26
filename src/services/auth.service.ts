import { api } from "./api";

import type {
    User,
    RegisterRequest,
    LoginRequest,
    AuthResponse
} from "../types/auth.types";

export const authService = {

    register: async (data: RegisterRequest): Promise<{ user: User }> => {
        const response = await api.post<{ user: User }>(
            "/auth/register",
            data
        );

        return response.data;
    },

    login: async (data: LoginRequest): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>(
            "/auth/login",
            data
        );

        return response.data;
    },

    session: async (signal?: AbortSignal): Promise<AuthResponse> => {
        const response = await api.get<AuthResponse>(
            "/auth/session",
            { signal }
        );

        return response.data;
    },

    logout: async (): Promise<void> => {
        await api.post("/auth/logout");
    }

};