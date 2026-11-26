import { useState } from "react";

import { Header } from "../../components/layout/Header";
import { HeroSection } from "../../components/home/heroSection/HeroSection";
import { CatalogSection } from "../../components/home/catalogSection/CatalogSection";
import { AuthModal } from "../../components/auth/AuthModal";

export const HomePage = () => {

    const [isAuthOpen, setIsAuthOpen] = useState(false);

    const onLogin = () => setIsAuthOpen(true);
    const onCloseAuth = () => setIsAuthOpen(false);

    return (
        <div className="min-h-screen w-full bg-[#120D0A] px-4 py-2 font-mono sm:px-8 lg:px-16 xl:px-[120px]">

            <Header onLogin={onLogin} />

            <main>

                <HeroSection />

                <div id="catalog" className="scroll-mt-4">
                    <CatalogSection />
                </div>

            </main>

            <AuthModal
                isOpen={isAuthOpen}
                onClose={onCloseAuth}
            />

        </div>
    );
};