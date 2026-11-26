
import bcrypt from "bcryptjs";
import { usersFixture } from "../fixtures/users";


import type {
    User,
    RegisterRequest
} from "../../types/auth.types";

export type MockUser = User & {
    passwordHash: string;
};

const STORAGE_KEY = "kurio_users_v2";

export const getUsers = (): MockUser[] => {
    const data = localStorage.getItem(STORAGE_KEY);

    if (data) {
        return JSON.parse(data);
    }

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(usersFixture)
    );

    return structuredClone(usersFixture);
};

export const createUser = async (
    data: RegisterRequest
): Promise<User> => {

    const passwordHash = await bcrypt.hash(data.password, 10);

    const users = getUsers();

    const newUser: MockUser = {
        id: crypto.randomUUID(),
        username: data.username.trim(),
        email: data.email.toLowerCase().trim(),
        passwordHash
    };

    users.push(newUser);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(users)
    );

    return {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email
    };
};


export const resetUsers = (): void => {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(usersFixture)
    );
};

export const updateUserPassword = async (
    userId: string,
    newPassword: string
): Promise<boolean> => {

    const passwordHash = await bcrypt.hash(
        newPassword,
        10
    );

    const users = getUsers();

    const user = users.find(
        user => user.id === userId
    );

    if (!user) return false;

    user.passwordHash = passwordHash;

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(users)
    );

    return true;

};