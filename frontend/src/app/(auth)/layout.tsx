import type { ReactNode } from "react";

interface AuthRootLayoutProps {
    children: ReactNode;
}

export default function AuthRootLayout({ children }: AuthRootLayoutProps) {
    return <>{children}</>;
}