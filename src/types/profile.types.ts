export type Profile = {
    userId: string;
    username: string;
    email: string;
    displayName: string;
    profileName: string;
    avatar: string | null;
    referralCode: string;
};

export type UpdateProfileRequest = {
    displayName: string;
    profileName: string;
    avatar: string | null;
};

export type UpdatePasswordRequest = {
    currentPassword: string;
    newPassword: string;
};