import { getSession } from "@/mocks/db/sessions";
import { HttpResponse } from "msw";

export const getAuthenticatedUserId = (
    request: Request
): string | null => {

    const authorization = request.headers.get(
        "Authorization"
    );

    const token = authorization?.match(
        /^Bearer\s+(.+)$/i
    )?.[1];

    if (!token) return null;

    return getSession(token)?.userId ?? null;

};


export const unauthorized = () => {

    return HttpResponse.json(
        {
            message: "Sessão inválida ou expirada."
        },
        { status: 401 }
    );

};