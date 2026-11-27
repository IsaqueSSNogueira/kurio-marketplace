import { useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogDescription
} from "../ui/dialog";

import { LoginForm } from "./LoginForm";
import { SignUpForm } from "./SignUpForm";

type AuthModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

type AuthTab = "login" | "register";

export const AuthModal = ({
    isOpen,
    onClose
}: AuthModalProps) => {

    const [activeTab, setActiveTab] = useState<AuthTab>("login");
    const [email, setEmail] = useState("");
    const [notice, setNotice] = useState("");
    const [pending, setPending] = useState(false);

    const isRegister = activeTab === "register";

    const changeTab = (tab: AuthTab) => {

        setActiveTab(tab);
        setNotice("");

    };

    const handleRegisterSuccess = (email: string) => {

        setEmail(email);
        setActiveTab("login");
        setNotice("Conta criada! Entre para continuar.");

    };

    const handleLoginSuccess = () => {

        setNotice("");
        onClose();

    };

    return (

        <Dialog
            open={isOpen}
            onOpenChange={open => {
                if (!open && !pending) onClose();
            }}
        >

            <DialogContent

                onEscapeKeyDown={event => {
                    if (pending) event.preventDefault();
                }}

                onInteractOutside={event => {
                    if (pending) event.preventDefault();
                }}

                onCloseAutoFocus={event => {
                    event.preventDefault();
                    document.getElementById("header-auth-action")?.focus();
                }}

                className="
                    !flex !flex-col !gap-0
                    !h-dvh !w-full !max-w-none
                    !max-h-dvh !rounded-none
                    !border-0 !bg-[#160F0B]
                    !px-7 !pb-8 !pt-[clamp(64px,14dvh,130px)]
                    overflow-y-auto
                    !text-[#F5F0EC]
                    font-mono shadow-none

                    sm:!h-auto
                    sm:!w-[calc(100%-2rem)]
                    sm:!max-w-[500px]
                    sm:!max-h-[90dvh]
                    sm:!rounded-md
                    sm:!border-b-[9px]
                    sm:!border-[#D88B4C]
                    sm:!bg-[#251711]
                    sm:!px-20 sm:!pt-12 sm:!pb-16
                "
            >

                <DialogTitle className="sr-only">
                    Acesso à conta Kurio
                </DialogTitle>


                {/* Marca mobile */}
                <div className="
                    mb-[clamp(40px,9dvh,86px)]
                    text-center text-[30px]
                    font-bold tracking-[4px]
                    sm:hidden
                ">
                    KURIO
                </div>


                {/* Título mobile */}
                <h2 className="
                    mb-8 text-center text-lg
                    font-bold sm:hidden
                ">

                    {isRegister
                        ? "Criar perfil de colecionador"
                        : "Entrar"
                    }

                </h2>


                {/* Abas desktop e alternância mobile */}
                <div className="
                    order-last mt-8 flex flex-wrap
                    items-center justify-center gap-2
                    text-sm text-[#C7AA8B]
                    sm:order-none sm:mb-9 sm:mt-0
                    sm:text-xl sm:font-semibold
                ">

                    <span className="sm:hidden">

                        {isRegister
                            ? "Já tem uma conta?"
                            : "Novo na Kurio?"
                        }

                    </span>


                    <button
                        type="button"
                        disabled={pending}
                        aria-pressed={!isRegister}
                        onClick={() => changeTab("login")}
                        className={`
                            cursor-pointer focus-visible:outline-2
                            ${!isRegister
                                ? "hidden text-[#E99A4B] sm:inline"
                                : "text-[#C7AA8B] sm:text-[#F5F0EC]"
                            }
                        `}
                    >
                        Entrar
                    </button>


                    <span
                        aria-hidden="true"
                        className="hidden text-[#9F6843] sm:inline"
                    >
                        |
                    </span>


                    <button
                        type="button"
                        disabled={pending}
                        aria-pressed={isRegister}
                        onClick={() => changeTab("register")}
                        className={`
                            cursor-pointer focus-visible:outline-2
                            ${isRegister
                                ? "hidden text-[#E99A4B] sm:inline"
                                : "text-[#C7AA8B] sm:text-[#F5F0EC]"
                            }
                        `}
                    >
                        Criar conta
                    </button>

                </div>


                {/* Descrição */}
                <DialogDescription className="
                    sr-only text-center text-xs
                    leading-relaxed !text-[#F5F0EC]
                    sm:not-sr-only sm:mb-6
                ">

                    {isRegister
                        ? "Crie seu perfil de colecionador e conecte uma carteira quando quiser."
                        : "Entre para gerenciar sua carteira, coleção e perfil de criador."
                    }

                </DialogDescription>


                {notice && (

                    <p
                        role="status"
                        className="mb-3 text-xs text-green-300"
                    >
                        {notice}
                    </p>

                )}


                {/* Formulários */}
                <div className="
                    max-sm:[&_input]:!h-[50px]
                    max-sm:[&_input]:!rounded-[10px]
                    max-sm:[&_input]:!border-[#43291C]
                    max-sm:[&_input]:!bg-transparent
                    max-sm:[&_input]:!px-4
                    max-sm:[&_input]:!text-sm
                    max-sm:[&_input]:placeholder:!text-[#BA965F]

                    max-sm:[&_input[type=password]]:!pr-11
                    max-sm:[&_input[name=password]]:!pr-11

                    max-sm:[&_input]:focus:!border-[#D88B4C]

                    max-sm:[&_button[type=submit]]:!mt-7
                    max-sm:[&_button[type=submit]]:!min-h-[60px]
                    max-sm:[&_button[type=submit]]:!rounded-[10px]
                    max-sm:[&_button[type=submit]]:!text-base
                    max-sm:[&_button[type=submit]]:!bg-[#D88B4C]
                ">

                    {isRegister ? (

                        <SignUpForm
                            onPending={setPending}
                            onSuccess={handleRegisterSuccess}
                        />

                    ) : (

                        <LoginForm
                            email={email}
                            onPending={setPending}
                            onSuccess={handleLoginSuccess}
                        />

                    )}

                </div>


                {/* Divisor */}
                <div className="
                    relative mb-3 mt-10
                    flex items-center justify-center
                    sm:my-6
                ">

                    <span
                        aria-hidden="true"
                        className="
                            absolute left-0 right-0 top-1/2
                            border-t border-[#452B20]
                            sm:-left-20 sm:-right-20
                        "
                    />

                    <span className="
                        relative bg-[#160F0B] px-3
                        text-xs sm:bg-[#251711]
                    ">
                        Ou continue com
                    </span>

                </div>


                {/* Login social */}
                <div className="flex flex-col gap-4 sm:gap-3">

                    <button
                        type="button"
                        disabled
                        className="
                            flex h-10 items-center justify-center gap-3
                            rounded border border-[#43291C]
                            text-sm text-[#C9AD97]
                            cursor-not-allowed
                            sm:border-[#654532] sm:text-xs sm:opacity-70
                        "
                    >

                        <svg
                            aria-hidden="true"
                            width="20"
                            height="20"
                            viewBox="0 0 48 48"
                        >
                            <path
                                fill="#EA4335"
                                d="M24 9.5c3.54 0 6.71 1.22 9.2 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                            />
                            <path
                                fill="#4285F4"
                                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 38.04 46.98 31.87 46.98 24.55z"
                            />
                            <path
                                fill="#FBBC05"
                                d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.78-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78z"
                            />
                            <path
                                fill="#34A853"
                                d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                            />
                        </svg>

                        Continuar com Google

                    </button>


                    <button
                        type="button"
                        disabled
                        className="
                            flex h-10 items-center justify-center gap-3
                            rounded border border-[#43291C]
                            text-sm text-[#C9AD97]
                            cursor-not-allowed
                            sm:border-[#654532] sm:text-xs sm:opacity-70
                        "
                    >

                        <span
                            aria-hidden="true"
                            className="
                                font-sans text-2xl font-bold
                                leading-none text-[#4267B2]
                            "
                        >
                            f
                        </span>

                        Continuar com Facebook

                    </button>


                    <p className="text-center text-[10px] text-[#C9AD97]">
                        Login social indisponível nesta demonstração.
                    </p>

                </div>

            </DialogContent>

        </Dialog>

    );

};