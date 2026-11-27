import { useState } from "react";

import { Header } from "@/components/layout/Header";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

import { HeroSection } from "@/components/home/heroSection/HeroSection";
import { CatalogSection } from "@/components/home/catalogSection/CatalogSection";
import { MobileCatalogSearch } from "@/components/home/catalogSection/MobileCatalogSearch";

import { AuthModal } from "@/components/auth/AuthModal";

export const HomePage = () => {

    const [isAuthOpen, setIsAuthOpen] = useState(false);

    const onLogin = () => setIsAuthOpen(true);
    const onCloseAuth = () => setIsAuthOpen(false);

    return (
        <div className="
            min-h-screen w-full
            bg-[#120D0A]
            px-6 pt-10 pb-36
            font-mono text-[#F5F0EC]
            sm:px-8
            lg:px-16 lg:py-2
            xl:px-[120px]
        ">

            <div className="hidden lg:block">

                <Header onLogin={onLogin} />

            </div>

            <main>

                <MobileCatalogSearch />

                <HeroSection />

                <div
                    id="catalog"
                    className="scroll-mt-4"
                >

                    <CatalogSection />

                </div>

            </main>

            <MobileNavigation onLogin={onLogin} />

            <AuthModal
                isOpen={isAuthOpen}
                onClose={onCloseAuth}
            />

        </div>
    );
};