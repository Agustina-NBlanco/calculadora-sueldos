import Link from "next/link";
import { navigationItems } from "@/constants/navigation";

interface NavigationProps {
    pathname: string;
    onNavigate?: () => void;
}

export default function Navigation({
    pathname,
    onNavigate,
}: NavigationProps) {
    return (
        <nav className="flex flex-1 flex-col gap-2 p-4">
            {navigationItems.map((item) => {
                const Icon = item.icon;

                const isActive =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${isActive
                                ? "bg-violet-600 text-white"
                                : "text-zinc-400 hover:bg-white/5 hover:text-white"
                            }`}
                    >
                        <Icon size={19} />
                        <span>{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}