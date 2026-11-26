import { http, HttpResponse, delay } from "msw";
import bcrypt from "bcryptjs";

import { getUsers, createUser } from "@/mocks/db/users";
import { mergeGuestCart } from "@/mocks/utils/mergeCart";

import {
    createSession,
    getSession,
    clearSession
} from "@/mocks/db/sessions";

import type {
    LoginRequest,
    RegisterRequest
} from "@/types/auth.types";


// Extrai o token de autenticação
const getToken = (request: Request): string | undefined => {

    const authorization = request.headers.get("Authorization");

    return authorization?.match(/^Bearer (\S+)$/i)?.[1];

};


export const authHandlers = [

    // CADASTRO

    http.post("/api/auth/register", async ({ request }) => {

        await delay(500);

        const data = await request.json() as RegisterRequest;

        // Validação dos campos obrigatórios
        if (
            typeof data?.username !== "string" ||
            typeof data?.email !== "string" ||
            typeof data?.password !== "string" ||
            !data.username.trim() ||
            !data.email.trim() ||
            !data.password
        ) {

            return HttpResponse.json(
                { message: "Preencha todos os campos." },
                { status: 400 }
            );

        }

        const email = data.email.toLowerCase().trim();

        // Validação do e-mail
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            return HttpResponse.json(
                { message: "Informe um e-mail válido." },
                { status: 400 }
            );

        }

        // Validação da senha
        if (data.password.length < 8) {

            return HttpResponse.json(
                { message: "A senha deve ter pelo menos 8 caracteres." },
                { status: 400 }
            );

        }

        // Verifica se o usuário já existe
        const users = getUsers();

        const userExists = users.some(
            user => user.email === email
        );

        if (userExists) {

            return HttpResponse.json(
                { message: "Este e-mail já está cadastrado." },
                { status: 409 }
            );

        }

        // Cria o usuário
        const user = await createUser(data);

        return HttpResponse.json(
            { user },
            { status: 201 }
        );

    }),


    // LOGIN

    http.post("/api/auth/login", async ({ request }) => {

        await delay(500);

        const data = await request.json() as LoginRequest;

        // Validação dos campos obrigatórios
        if (
            typeof data?.email !== "string" ||
            typeof data?.password !== "string" ||
            !data.email.trim() ||
            !data.password
        ) {

            return HttpResponse.json(
                { message: "Preencha todos os campos." },
                { status: 400 }
            );

        }

        // Busca o usuário pelo e-mail
        const user = getUsers().find(
            user => user.email === data.email.toLowerCase().trim()
        );

        // Verifica as credenciais
        if (
            !user ||
            !(await bcrypt.compare(data.password, user.passwordHash))
        ) {

            return HttpResponse.json(
                { message: "E-mail ou senha incorretos." },
                { status: 401 }
            );

        }

        // Transfere o carrinho visitante para a conta
        mergeGuestCart(user.id);

        // Cria uma sessão
        const session = createSession(user.id);

        return HttpResponse.json({

            user: {
                id: user.id,
                username: user.username,
                email: user.email
            },

            token: session.token

        });

    }),


    // CONSULTA DA SESSÃO

    http.get("/api/auth/session", ({ request }) => {

        const token = getToken(request);

        const session = token ? getSession(token) : null;

        // Verifica se a sessão é válida
        if (!session) {

            return HttpResponse.json(
                { message: "Sessão inválida ou expirada." },
                { status: 401 }
            );

        }

        // Recupera o usuário autenticado
        const user = getUsers().find(
            user => user.id === session.userId
        );

        if (!user) {

            clearSession();

            return HttpResponse.json(
                { message: "Usuário não encontrado." },
                { status: 401 }
            );

        }

        return HttpResponse.json({

            user: {
                id: user.id,
                username: user.username,
                email: user.email
            },

            token: session.token

        });

    }),


    // LOGOUT

    http.post("/api/auth/logout", ({ request }) => {

        const token = getToken(request);

        if (token && getSession(token)) {

            clearSession();

        }

        return new HttpResponse(null, {
            status: 204
        });

    }),

];