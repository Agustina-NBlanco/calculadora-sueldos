"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
    { label: "Funcionalidades", href: "#funcionalidades" },
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Acerca de", href: "#acerca" },
];

export default function HomeNavbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="absolute top-0 left-0 z-50 w-full">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-6 sm:py-6 lg:px-8">

                {/* Logo */}
                <Link
                    href="/"
                    onClick={closeMenu}
                    className="text-xl font-bold tracking-tight text-white"
                >
                    CalculaTu<span className="text-violet-400">Sueldo</span>
                </Link>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-6 lg:flex xl:gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm text-gray-400 transition-colors hover:text-white"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Desktop account actions */}
                <div className="hidden items-center gap-5 lg:flex">
                    <Link
                        href="/login"
                        className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
                    >
                        Iniciar sesión
                    </Link>

                    <Link
                        href="/register"
                        className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
                    >
                        Registrarse
                    </Link>
                </div>

                {/* Mobile menu button */}
                <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={isMenuOpen}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
                >
                    {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile menu */}
            {isMenuOpen && (
                <div className="absolute top-full right-5 left-5 rounded-2xl border border-white/10 bg-[#0d1422] p-5 shadow-xl shadow-black/30 sm:right-6 sm:left-6 lg:hidden">
                    <div className="flex flex-col gap-5">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={closeMenu}
                                className="text-base text-gray-300 transition-colors hover:text-white"
                            >
                                {link.label}
                            </a>
                        ))}

                        <div className="border-t border-white/10 pt-5">
                            <div className="flex gap-3">
                                <Link
                                    href="/login"
                                    onClick={closeMenu}
                                    className="flex flex-1 items-center justify-center rounded-full border border-violet-400/30 px-3 py-3 text-center text-base font-semibold text-gray-200 transition-colors hover:bg-white/5"
                                >
                                    Iniciar sesión
                                </Link>

                                <Link
                                    href="/register"
                                    onClick={closeMenu}
                                    className="flex flex-1 items-center justify-center rounded-full bg-violet-600 px-3 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-violet-500"
                                >
                                    Registrarse
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
