
"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Brand from "./sidebar/Brand";
import Navigation from "./sidebar/Navigation";
import UserMenu from "./sidebar/UserMenu";

export default function Sidebar() {
    const pathname = usePathname();

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    useEffect(() => {
        if (!isMobileMenuOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                closeMobileMenu();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isMobileMenuOpen]);

    useEffect(() => {
        if (!isMobileMenuOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isMobileMenuOpen]);

    return (
        <>
            {/* Sidebar desktop */}
            <aside className="fixed inset-y-0 left-0 z-40 hidden h-screen w-64 flex-col border-r border-white/10 bg-[#0b1120] lg:flex">
                <div className="flex h-24 items-center border-b border-white/10 px-6">
                    <Brand />
                </div>

                <Navigation pathname={pathname} />

                <UserMenu />
            </aside>

            {/* Header mobile y tablet */}
            <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-[#0b1120] px-4 lg:hidden">
                <Brand />

                <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    aria-label={
                        isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"
                    }
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="mobile-navigation"
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition hover:bg-white/5 hover:text-white"
                >
                    {isMobileMenuOpen ? (
                        <X size={23} />
                    ) : (
                        <Menu size={23} />
                    )}
                </button>
            </header>

            {/* Drawer mobile y tablet */}
            {isMobileMenuOpen && (
                <>
                    <button
                        type="button"
                        aria-label="Cerrar menú"
                        onClick={closeMobileMenu}
                        className="fixed inset-x-0 bottom-0 top-16 z-40 bg-black/60 lg:hidden"
                    />

                    <aside
                        id="mobile-navigation"
                        className="fixed bottom-0 left-0 top-16 z-50 flex w-[min(18rem,85vw)] flex-col overflow-y-auto overscroll-contain border-r border-white/10 bg-[#0b1120] shadow-2xl lg:hidden"
                    >
                        <Navigation
                            pathname={pathname}
                            onNavigate={closeMobileMenu}
                        />

                        <UserMenu onNavigate={closeMobileMenu} />
                    </aside>
                </>
            )}
        </>
    );
}
