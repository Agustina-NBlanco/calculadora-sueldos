import type { ReactNode } from "react";

interface StepCardProps {
    number: string;
    icon: ReactNode;
    title: string;
    description: string;
}

export default function StepCard({ number, icon, title, description }: StepCardProps) {
    return (
        <article className="relative rounded-2xl border border-white/10 bg-[#0d1422] p-6 transition-colors hover:border-violet-400/30">
            <div className="mb-6 flex items-center justify-between">
                <span className="text-3xl font-bold tracking-tight text-violet-400/70">
                    {number}
                </span>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-400">
                    {icon}
                </div>
            </div>

            <h3 className="text-lg font-semibold text-white">
                {title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-gray-400">
                {description}
            </p>
        </article>
    );
}
