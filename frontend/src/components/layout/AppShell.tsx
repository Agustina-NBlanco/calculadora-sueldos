import type { ReactNode } from "react";
import Sidebar from "./Sidebar";

interface AppShellProps {
    children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
    return (
        <div className="min-h-screen bg-[#080d18] text-white">
            <Sidebar />

            <main className="min-h-screen min-w-0 overflow-x-hidden pt-16 lg:pt-0 lg:pl-64">
                {children}
            </main>
        </div>
    );
}