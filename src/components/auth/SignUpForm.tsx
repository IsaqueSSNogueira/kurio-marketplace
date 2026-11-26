import { useState } from "react";
import type { FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";
import { getAuthError } from "../../services/authError";
import { inputClass, submitClass } from "./formStyles";

type SignUpFormProps = {
    onSuccess: (email: string) => void;
    onPending: (pending: boolean) => void;
};

export const SignUpForm = ({
    onSuccess,
    onPending
}: SignUpFormProps) => {

    const { register } = useAuth();

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [passwordMismatch, setPasswordMismatch] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {

        event.preventDefault();

        if (register.isPending) return;

        const data = new FormData(event.currentTarget);

        const username = String(data.get("username")).trim();
        const email = String(data.get("email")).trim();
        const password = String(data.get("password"));

        setError("");
        setPasswordMismatch(false);

        if (!username) {
            setError("Informe seu nome de usuário.");
            return;
        }

        if (password !== data.get("confirmation")) {
            setPasswordMismatch(true);
            return;
        }

        onPending(true);

        try {
            await register.mutateAsync({
                username,
                email,
                password
            });

            onSuccess(email);

        } catch (error) {
            setError(getAuthError(error));

        } finally {
            onPending(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            aria-busy={register.isPending}
        >
            <fieldset
                disabled={register.isPending}
                className="flex min-w-0 flex-col gap-3"
            >
                <input
                    name="username"
                    type="text"
                    required
                    autoComplete="username"
                    placeholder="Nome de usuário"
                    aria-label="Nome de usuário"
                    className={inputClass}
                />

                <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Digite seu e-mail"
                    aria-label="E-mail"
                    className={inputClass}
                />

                <div className="relative">

                    <input
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={8}
                        autoComplete="new-password"
                        placeholder="Senha"
                        aria-label="Senha (mínimo de 8 caracteres)"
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

                <input
                    name="confirmation"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    placeholder="Confirmar senha"
                    aria-label="Confirmar senha"
                    aria-invalid={passwordMismatch}
                    aria-describedby={passwordMismatch ? "password-error" : undefined}
                    onChange={() => setPasswordMismatch(false)}
                    className={inputClass}
                />

                {passwordMismatch && (
                    <p
                        id="password-error"
                        role="alert"
                        className="text-xs text-red-300"
                    >
                        As senhas não coincidem.
                    </p>
                )}

                {error && (
                    <p role="alert" className="text-xs text-red-300">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className={submitClass}
                >
                    {register.isPending ? "Criando conta..." : "Criar conta"}
                </button>

            </fieldset>
        </form>
    );
};