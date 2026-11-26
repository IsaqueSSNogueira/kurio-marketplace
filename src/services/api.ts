
import axios from "axios";
import { getToken } from "./token";

export const api = axios.create({
    baseURL: "/api",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json"
    }
});

// Intercepta as requisições antes de enviá-las
api.interceptors.request.use(config => {

    const token = getToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});