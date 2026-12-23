
import type { ReactNode } from "react";

interface FeatureCardProps {
    icon: ReactNode;
    title: string;
    description: string;
    className?: string;
    children?: ReactNode;
}

export default function FeatureCard({
    icon,
    title,
    description,
    className = "",
    children,
}: FeatureCardProps) {
    return (
        <article
            className={`group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d1422] p-6 transition-colors hover:border-violet-400/30 ${className}`}
        >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-400">
                {icon}
            </div>

            <h3 className="text-lg font-semibold text-white">
                {title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-gray-400">
                {description}
            </p>

            {children && (
                <div className="mt-6">
                    {children}
                </div>
            )}
        </article>
    );
}
