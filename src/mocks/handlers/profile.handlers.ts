import {
    http,
    HttpResponse,
    delay
} from "msw";

import bcrypt from "bcryptjs";

import {
    getProfile,
    saveProfile
} from "@/mocks/db/profiles";

import {
    getUsers,
    updateUserPassword
} from "@/mocks/db/users";

import {
    getAuthenticatedUserId,
    unauthorized
} from "@/mocks/utils/auth.utils";

import type {
    UpdateProfileRequest,
    UpdatePasswordRequest
} from "@/types/profile.types";


export const profileHandlers = [

    // Consultar perfil
    http.get("/api/profile", async ({ request }) => {

        await delay(300);

        const userId = getAuthenticatedUserId(request);

        if (!userId) return unauthorized();

        const profile = getProfile(userId);

        if (!profile) {

            return HttpResponse.json(
                { message: "Perfil não encontrado." },
                { status: 404 }
            );

        }

        return HttpResponse.json(profile);

    }),


    // Atualizar perfil
    http.patch("/api/profile", async ({ request }) => {

        await delay(400);

        const userId = getAuthenticatedUserId(request);

        if (!userId) return unauthorized();

        const body = (
            await request.json().catch(() => null)
        ) as UpdateProfileRequest | null;


        if (
            !body ||
            typeof body.displayName !== "string" ||
            typeof body.profileName !== "string" ||
            body.displayName.trim().length < 2 ||
            body.displayName.trim().length > 60 ||
            body.profileName.trim().length < 2 ||
            body.profileName.trim().length > 40
        ) {

            return HttpResponse.json(
                { message: "Preencha os dados corretamente." },
                { status: 400 }
            );

        }


        // Validar avatar
        if (
            body.avatar !== null &&
            (
                typeof body.avatar !== "string" ||
                body.avatar.length > 500000 ||
                !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(
                    body.avatar
                )
            )
        ) {

            return HttpResponse.json(
                { message: "Imagem de perfil inválida ou muito grande." },
                { status: 400 }
            );

        }


        const profile = getProfile(userId);

        if (!profile) {

            return HttpResponse.json(
                { message: "Perfil não encontrado." },
                { status: 404 }
            );

        }


        const updatedProfile = {

            ...profile,

            displayName: body.displayName.trim(),

            profileName: body.profileName.trim(),

            avatar: body.avatar

        };


        saveProfile(updatedProfile);

        return HttpResponse.json(updatedProfile);

    }),


    // Alterar senha
    http.patch(
        "/api/profile/password",
        async ({ request }) => {

            await delay(500);

            const userId = getAuthenticatedUserId(request);

            if (!userId) return unauthorized();


            const body = (
                await request.json().catch(() => null)
            ) as UpdatePasswordRequest | null;


            if (
                !body ||
                typeof body.currentPassword !== "string" ||
                typeof body.newPassword !== "string" ||
                body.newPassword.length < 8 ||
                body.newPassword.length > 72 ||
                body.currentPassword === body.newPassword
            ) {

                return HttpResponse.json(
                    {
                        message: "Informe uma nova senha válida de pelo menos 8 caracteres."
                    },
                    { status: 400 }
                );

            }


            const user = getUsers().find(
                user => user.id === userId
            );

            if (!user) return unauthorized();


            const isPasswordValid = await bcrypt.compare(
                body.currentPassword,
                user.passwordHash
            );


            if (!isPasswordValid) {

                return HttpResponse.json(
                    { message: "Senha atual incorreta." },
                    { status: 400 }
                );

            }


            // Verificar novamente a sessão
            if (
                getAuthenticatedUserId(request) !== userId
            ) {
                return unauthorized();
            }


            const updated = await updateUserPassword(
                userId,
                body.newPassword
            );

            if (!updated) return unauthorized();


            return HttpResponse.json({
                message: "Senha alterada com sucesso."
            });

        }
    )

];