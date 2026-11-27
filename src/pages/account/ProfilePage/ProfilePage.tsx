import { useState } from "react";
import type { FormEvent } from "react";

import { UserRound, Eye, EyeOff } from "lucide-react";

import { AccountLayout } from "@/components/account/AccountLayout";

import { useProfile } from "@/hooks/useProfile";
import { getAuthError } from "@/services/authError";

import type { Profile } from "@/types/profile.types";

const inputClass =
    "h-11 w-full rounded-md border border-[#654532] bg-transparent px-3 text-sm text-[#F5F0EC] outline-none focus:border-[#D88B4C]";

const labelClass =
    "flex min-w-0 flex-col gap-2 text-sm";

const buttonClass =
    "cursor-pointer rounded-md bg-[#D88B4C] px-8 py-3 text-sm font-bold text-[#17100C] hover:bg-[#E99A4B] disabled:opacity-50";

const ProfileForm = ({ profile }: { profile: Profile }) => {

    const { updateProfile, updatePassword } = useProfile();

    const [displayName, setDisplayName] =
        useState(profile.displayName);

    const [profileName, setProfileName] =
        useState(profile.profileName);

    const [avatar, setAvatar] =
        useState<string | null>(profile.avatar);

    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const [passwordError, setPasswordError] = useState("");
    const [passwordNotice, setPasswordNotice] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const handleAvatar = (file?: File) => {

        if (!file) return;

        setError("");
        setNotice("");

        if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {

            setError("Selecione uma imagem PNG, JPEG ou WebP.");
            return;

        }

        if (file.size > 350000) {

            setError("Selecione uma imagem de até 350 kB.");
            return;

        }

        const reader = new FileReader();

        reader.onload = () => {

            if (typeof reader.result === "string") {

                setAvatar(reader.result);

            }

        };

        reader.onerror = () => {

            setError("Não foi possível carregar a imagem.");

        };

        reader.readAsDataURL(file);

    };

    const handleSave = async (
        event: FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();

        setError("");
        setNotice("");

        try {

            await updateProfile.mutateAsync({
                displayName: displayName.trim(),
                profileName: profileName.trim(),
                avatar
            });

            setNotice("Perfil atualizado com sucesso.");

        } catch (error) {

            setError(getAuthError(error));

        }

    };

    const handlePassword = async (
        event: FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();

        const form = event.currentTarget;
        const data = new FormData(form);

        const currentPassword =
            String(data.get("currentPassword") ?? "");

        const newPassword =
            String(data.get("newPassword") ?? "");

        const confirmation =
            String(data.get("confirmation") ?? "");

        setPasswordError("");
        setPasswordNotice("");

        if (newPassword !== confirmation) {

            setPasswordError("As senhas não coincidem.");

            return;

        }

        try {

            await updatePassword.mutateAsync({
                currentPassword,
                newPassword
            });

            form.reset();

            setPasswordNotice("Senha alterada com sucesso.");

        } catch (error) {

            setPasswordError(getAuthError(error));

        }

    };

    return (

        <div className="space-y-10">

            <section>

                <h1 className="mb-7 text-xl font-bold">
                    Perfil do colecionador
                </h1>

                <form onSubmit={handleSave}>

                    <fieldset
                        disabled={updateProfile.isPending}
                        className="grid min-w-0 gap-x-7 gap-y-5 sm:grid-cols-2"
                    >

                        <label className={labelClass}>

                            Nome de exibição *

                            <input
                                required
                                minLength={2}
                                maxLength={60}
                                value={displayName}
                                onChange={event => setDisplayName(event.target.value)}
                                className={inputClass}
                            />

                        </label>

                        <label className={labelClass}>

                            Nome de usuário

                            <input
                                readOnly
                                value={profile.username}
                                className={`${inputClass} opacity-60`}
                            />

                        </label>

                        <label className={labelClass}>

                            E-mail

                            <input
                                type="email"
                                readOnly
                                value={profile.email}
                                className={`${inputClass} opacity-60`}
                            />

                        </label>

                        <label className={labelClass}>

                            Nome do perfil *

                            <input
                                required
                                minLength={2}
                                maxLength={40}
                                value={profileName}
                                onChange={event => setProfileName(event.target.value)}
                                className={inputClass}
                            />

                        </label>


                        {/* Avatar */}

                        <div className="sm:col-span-2">

                            <p className="mb-4 text-sm">Avatar</p>

                            <div className="flex flex-wrap items-center gap-5">

                                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#654532] bg-[#251711]">

                                    {avatar ? (

                                        <img
                                            src={avatar}
                                            alt="Avatar do colecionador"
                                            className="h-full w-full object-cover"
                                        />

                                    ) : (

                                        <UserRound
                                            size={35}
                                            className="text-[#B18D72]"
                                        />

                                    )}

                                </div>

                                <label className="cursor-pointer rounded-md bg-[#D88B4C] px-5 py-2 text-sm font-bold text-[#17100C] focus-within:ring-2 focus-within:ring-white">

                                    Alterar

                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        className="sr-only"
                                        onChange={event => {

                                            handleAvatar(event.target.files?.[0]);

                                            event.target.value = "";

                                        }}
                                    />

                                </label>

                                <button
                                    type="button"
                                    onClick={() => setAvatar(null)}
                                    className="cursor-pointer text-sm text-[#B18D72]"
                                >
                                    Remover
                                </button>

                            </div>

                        </div>

                        {error && (

                            <p role="alert" className="text-sm text-red-300 sm:col-span-2">
                                {error}
                            </p>

                        )}

                        {notice && (

                            <p role="status" className="text-sm text-[#D88B4C] sm:col-span-2">
                                {notice}
                            </p>

                        )}

                        <div className="sm:col-span-2">

                            <button
                                type="submit"
                                disabled={updateProfile.isPending}
                                className={buttonClass}
                            >

                                {updateProfile.isPending
                                    ? "Salvando..."
                                    : "Salvar perfil"}

                            </button>

                        </div>

                    </fieldset>

                </form>

            </section>


            {/* Alterar senha */}

            <section className="border-t border-[#654532] pt-8">

                <h2 className="mb-6 text-xl font-bold">
                    Alterar senha
                </h2>

                <form
                    onSubmit={handlePassword}
                    className="max-w-md"
                >

                    <fieldset
                        disabled={updatePassword.isPending}
                        className="space-y-5"
                    >

                        <div className="flex justify-end">

                            <button
                                type="button"
                                aria-label={showPassword ? "Ocultar senhas" : "Exibir senhas"}
                                aria-pressed={showPassword}
                                onClick={() => setShowPassword(current => !current)}
                                className="flex cursor-pointer items-center gap-2 text-xs text-[#B18D72]"
                            >

                                {showPassword
                                    ? <EyeOff size={17} />
                                    : <Eye size={17} />}

                                {showPassword ? "Ocultar" : "Exibir"}

                            </button>

                        </div>

                        <label className={labelClass}>

                            Senha atual *

                            <input
                                required
                                name="currentPassword"
                                autoComplete="current-password"
                                type={showPassword ? "text" : "password"}
                                className={inputClass}
                            />

                        </label>

                        <label className={labelClass}>

                            Nova senha *

                            <input
                                required
                                minLength={8}
                                maxLength={72}
                                name="newPassword"
                                autoComplete="new-password"
                                type={showPassword ? "text" : "password"}
                                className={inputClass}
                            />

                        </label>

                        <label className={labelClass}>

                            Confirmar nova senha *

                            <input
                                required
                                minLength={8}
                                maxLength={72}
                                name="confirmation"
                                autoComplete="new-password"
                                type={showPassword ? "text" : "password"}
                                className={inputClass}
                            />

                        </label>

                        {passwordError && (

                            <p role="alert" className="text-sm text-red-300">
                                {passwordError}
                            </p>

                        )}

                        {passwordNotice && (

                            <p role="status" className="text-sm text-[#D88B4C]">
                                {passwordNotice}
                            </p>

                        )}

                        <button
                            type="submit"
                            disabled={updatePassword.isPending}
                            className={buttonClass}
                        >

                            {updatePassword.isPending
                                ? "Salvando..."
                                : "Salvar senha"}

                        </button>

                    </fieldset>

                </form>

            </section>

        </div>

    );

};

const ProfileContent = () => {

    const {
        profile,
        query,
        isLoading,
        isError
    } = useProfile();

    if (isLoading) {

        return (

            <div
                role="status"
                aria-label="Carregando perfil"
                className="h-80 animate-pulse rounded-md bg-[#251711] motion-reduce:animate-none"
            />

        );

    }

    if (isError || !profile) {

        return (

            <div role="alert">

                <p>Não foi possível carregar seu perfil.</p>

                <button
                    onClick={() => query.refetch()}
                    className="mt-4 cursor-pointer text-[#D88B4C]"
                >
                    Tentar novamente
                </button>

            </div>

        );

    }

    return (

        <ProfileForm
            key={profile.userId}
            profile={profile}
        />

    );

};

export const ProfilePage = () => (

    <AccountLayout active="profile">

        <div className="space-y-10">

            <ProfileContent />

        </div>

    </AccountLayout>

);