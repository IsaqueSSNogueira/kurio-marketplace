import { useState } from "react";
import type { FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";
import { getAuthError } from "../../services/authError";
import { inputClass, submitClass } from "./formStyles";

type LoginFormProps = {
    onSuccess: () => void;
    onPending: (pending: boolean) => void;
    email?: string;
};

export const LoginForm = ({
    onSuccess,
    onPending,
    email = ""
}: LoginFormProps) => {

    const { login } = useAuth();

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {

        event.preventDefault();

        if (login.isPending) return;

        const data = new FormData(event.currentTarget);

        setError("");
        onPending(true);

        try {
            await login.mutateAsync({
                email: String(data.get("email")).trim(),
                password: String(data.get("password"))
            });

            onSuccess();

        } catch (error) {
            setError(getAuthError(error));

        } finally {
            onPending(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3"
            aria-busy={login.isPending}
        >
            <fieldset
                disabled={login.isPending}
                className="flex min-w-0 flex-col gap-3"
            >
                <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    defaultValue={email}
                    placeholder="Digite seu e-mail"
                    aria-label="E-mail"
                    className={inputClass}
                />

                <div className="relative">

                    <input
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        autoComplete="current-password"
                        placeholder="Senha"
                        aria-label="Senha"
                        className={`${inputClass} pr-10`}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#D8A66D] focus-visible:outline-2"
                    >
                        {showPassword
                            ? <EyeOff size={18} />
                            : <Eye size={18} />
                        }
                    </button>

                </div>

                <button
                    type="button"
                    disabled
                    title="Recuperação de senha indisponível na demonstração"
                    className="self-end text-xs text-[#D88B4C] opacity-70 disabled:cursor-not-allowed"
                >
                    Esqueceu a senha?
                </button>

                {error && (
                    <p role="alert" className="text-xs text-red-300">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className={submitClass}
                >
                    {login.isPending ? "Entrando..." : "Entrar"}
                </button>

            </fieldset>
        </form>
    );
};