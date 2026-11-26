import type { Session } from "../../types/auth.types";

const STORAGE_KEY = "kurio_mock_session";
const SESSION_DURATION = 60 * 60 * 1000;

export const createSession = (userId: string): Session => {

    const session: Session = {
        token: crypto.randomUUID(),
        userId,
        expiresAt: Date.now() + SESSION_DURATION
    };

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(session)
    );

    return session;
};

export const clearSession = (): void => {
    localStorage.removeItem(STORAGE_KEY);
};

export const getSession = (token: string): Session | null => {

    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) return null;

    const session: Session = JSON.parse(data);

    if (session.token !== token) {
        return null;
    }

    if (Date.now() >= session.expiresAt) {
        clearSession();
        return null;
    }

    return session;
};

export const expireSession = (): void => {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) return;

    const session: Session = JSON.parse(data);

    session.expiresAt = 0;

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(session)
    );
};