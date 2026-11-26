


export type User = {
    id: string;
    username: string;
    email: string;
};

export type RegisterRequest = {
    username: string;
    email: string;
    password: string;
};

export type LoginRequest = {
    email: string;
    password: string;
};

export type AuthResponse = {
    user: User;
    token: string;
};

export type Session = {
    token: string;
    userId: string;
    expiresAt: number;
};

export type ApiError = {
    message: string;
};