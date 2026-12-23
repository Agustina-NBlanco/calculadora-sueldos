
import Link from "next/link";
import type { ReactNode } from "react";

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    description: string;
}

export default function AuthLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12">
            {/* Background decoration */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[130px] md:hidden lg:block" />
                <div className="absolute top-1/2 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px] md:hidden lg:block" />            </div>

            <div className="relative z-10 w-full max-w-md">
                <div className="mb-8 text-center">
                    <Link
                        href="/"
                        className="text-2xl font-bold tracking-tight text-white"
                    >
                        CalculaTu<span className="text-violet-400">Sueldo</span>
                    </Link>

                    <h1 className="mt-8 text-3xl font-bold tracking-tight text-white">
                        {title}
                    </h1>

                    <p className="mt-3 text-base leading-relaxed text-gray-400">
                        {description}
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-6 shadow-xl shadow-black/20 sm:p-8">
                    {children}
                </div>

                <p className="mt-8 text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} CalculaTuSueldo
                </p>
            </div>
        </main>
    );
}
