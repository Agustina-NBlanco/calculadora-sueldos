import { ChevronUp, LogOut, UserRound } from "lucide-react";
import Link from "next/link";

interface UserMenuProps {
    onNavigate?: () => void;
}

export default function UserMenu({ onNavigate }: UserMenuProps) {
    return (
        <div className="border-t border-white/10 p-4">
            <details className="group relative">
                <summary className="mb-2 flex cursor-pointer list-none items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-white/5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-600 font-semibold text-white">
                        A
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">
                            Usuario
                        </p>

                        <p className="truncate text-xs text-zinc-400">
                            usuario@email.com
                        </p>
                    </div>

                    <ChevronUp
                        size={17}
                        className="shrink-0 text-zinc-500 transition-transform group-open:rotate-180"
                    />
                </summary>

                <div className="absolute bottom-full left-0 z-50 mb-2 w-full overflow-hidden rounded-xl border border-white/10 bg-[#111827] p-2 shadow-xl">
                    <Link
                        href="/profile"
                        onClick={onNavigate}
                        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
                    >
                        <UserRound size={18} />
                        <span>Mi perfil</span>
                    </Link>

                    <div className="my-1 border-t border-white/10" />

                    <button
                        type="button"
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-400 transition hover:bg-red-500/10 hover:text-red-400"
                    >
                        <LogOut size={18} />
                        <span>Cerrar sesión</span>
                    </button>
                </div>
            </details>
        </div>
    );
}