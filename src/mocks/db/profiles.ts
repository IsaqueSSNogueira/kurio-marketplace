import { getUsers } from "./users";
import type { Profile } from "@/types/profile.types";

const STORAGE_KEY = "kurio_profiles";

type ProfileStorage = Record<string, Profile>;


const readProfiles = (): ProfileStorage => {

    try {

        return JSON.parse(
            localStorage.getItem(STORAGE_KEY) ?? "{}"
        );

    } catch {

        return {};

    }

};


export const saveProfile = (profile: Profile) => {

    const profiles = readProfiles();

    profiles[profile.userId] = profile;

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(profiles)
    );

};


export const getProfile = (
    userId: string
): Profile | null => {

    const user = getUsers().find(
        user => user.id === userId
    );

    if (!user) return null;

    const profiles = readProfiles();

    const existingProfile = profiles[userId];

    if (existingProfile) {

        return {
            ...existingProfile,
            username: user.username,
            email: user.email
        };

    }


    const profile: Profile = {

        userId,

        username: user.username,

        email: user.email,

        displayName: user.username,

        profileName: user.username,

        avatar: null,

        referralCode: ""

    };

    saveProfile(profile);

    return profile;

};


export const resetProfiles = () => {

    localStorage.removeItem(STORAGE_KEY);

};