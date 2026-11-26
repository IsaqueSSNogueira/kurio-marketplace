import { api } from "./api";

import type {
    Profile,
    UpdateProfileRequest,
    UpdatePasswordRequest
} from "@/types/profile.types";


export const profileService = {

    async get(signal?: AbortSignal): Promise<Profile> {

        const response = await api.get<Profile>(
            "/profile",
            { signal }
        );

        return response.data;

    },


    async update(
        data: UpdateProfileRequest
    ): Promise<Profile> {

        const response = await api.patch<Profile>(
            "/profile",
            data
        );

        return response.data;

    },


    async updatePassword(
        data: UpdatePasswordRequest
    ): Promise<{ message: string }> {

        const response = await api.patch(
            "/profile/password",
            data
        );

        return response.data;

    }

};