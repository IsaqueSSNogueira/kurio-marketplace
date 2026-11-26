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
                    !w-[calc(100%-2rem)] !max-w-[500px]
                    max-h-[90dvh] overflow-y-auto
                    !gap-0 !rounded-md
                    !border-0 !border-b-[9px]
                    !border-[#D88B4C]
                    !bg-[#251711]
                    !px-6 !py-10
                    sm:!px-20 sm:!pt-12 sm:!pb-16
                    !text-[#F5F0EC]
                    font-mono shadow-none
                "
            >

                <DialogTitle className="sr-only">
                    Acesso à conta Kurio
                </DialogTitle>

                {/* Abas */}
                <div className="mb-9 flex items-center justify-center gap-2 text-base font-semibold sm:text-xl">

                    <button
                        type="button"
                        disabled={pending}
                        aria-pressed={!isRegister}
                        onClick={() => changeTab("login")}
                        className={`
                            cursor-pointer focus-visible:outline-2
                            ${!isRegister
                                ? "text-[#E99A4B]"
                                : "text-[#F5F0EC]"
                            }
                        `}
                    >
                        Entrar
                    </button>

                    <span
                        aria-hidden="true"
                        className="text-[#9F6843]"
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
                                ? "text-[#E99A4B]"
                                : "text-[#F5F0EC]"
                            }
                        `}
                    >
                        Criar conta
                    </button>

                </div>

                {/* Descrição */}
                <DialogDescription className="mb-6 text-center text-xs leading-relaxed !text-[#F5F0EC]">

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

                {/* Divisor */}
                <div className="relative my-6 flex items-center justify-center">

                    <span
                        aria-hidden="true"
                        className="absolute -left-6 -right-6 top-1/2 border-t border-[#452B20] sm:-left-20 sm:-right-20"
                    />

                    <span className="relative bg-[#251711] px-3 text-xs">
                        Ou continue com
                    </span>

                </div>

                {/* Login social */}
                <div className="flex flex-col gap-3">

                    <button
                        type="button"
                        disabled
                        className="h-10 rounded border border-[#654532] text-xs text-[#C9AD97] opacity-70 cursor-not-allowed"
                    >
                        <span
                            aria-hidden="true"
                            className="mr-3 font-bold text-[#4285F4]"
                        >
                            G
                        </span>

                        Continuar com Google
                    </button>

                    <button
                        type="button"
                        disabled
                        className="h-10 rounded border border-[#654532] text-xs text-[#C9AD97] opacity-70 cursor-not-allowed"
                    >
                        <span
                            aria-hidden="true"
                            className="mr-3 font-bold text-[#4267B2]"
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