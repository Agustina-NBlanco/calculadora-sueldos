import type { HTMLAttributes } from "react";

export default function Card({ children, className = "", ...props }: HTMLAttributes<HTMLElement>) {
    return (
        <section {...props} className={`rounded-2xl border border-white/10 bg-[#0d1422] p-5 ${className}`}>
            {children}
        </section>
    );
}