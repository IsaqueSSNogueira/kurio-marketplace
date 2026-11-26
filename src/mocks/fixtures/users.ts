import bcrypt from "bcryptjs";
import type { MockUser } from "../db/users";

const passwordHash = bcrypt.hashSync("Teste123!", 10);

export const usersFixture: MockUser[] = [
    {
        id: "user-001",
        username: "Alex",
        email: "alex@example.com",
        passwordHash
    },
    {
        id: "user-002",
        username: "Juliana",
        email: "morgan@example.com",
        passwordHash
    }
];