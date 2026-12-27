"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

interface ProfilePasswordFieldProps {
    id: string;
    label: string;
    value: string;
    error?: string;
    autoComplete: string;
    onChange: (value: string) => void;
    onBlur: () => void;
}

export default function ProfilePasswordField({
    id,
    label,
    value,
    error,
    autoComplete,
    onChange,
    onBlur,
}: ProfilePasswordFieldProps) {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div>
            <label
                htmlFor={id}
                className="mb-2 block text-sm font-medium text-zinc-300"
            >
                {label}
            </label>

            <div
                className={`flex items-center gap-3 rounded-lg border bg-[#080d18] px-3 transition ${error
                    ? "border-red-500/60"
                    : "border-white/10 focus-within:border-violet-500"
                    }`}
            >
                <LockKeyhole
                    size={18}
                    className="shrink-0 text-zinc-500"
                />

                <input
                    id={id}
                    type={isVisible ? "text" : "password"}
                    value={value}
                    autoComplete={autoComplete}
                    onChange={(event) => onChange(event.target.value)}
                    onBlur={onBlur}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-600"
                />

                <button
                    type="button"
                    onClick={() => setIsVisible((prev) => !prev)}
                    aria-label={
                        isVisible
                            ? "Ocultar contraseña"
                            : "Mostrar contraseña"
                    }
                    className="shrink-0 text-zinc-500 transition hover:text-white"
                >
                    {isVisible ? (
                        <EyeOff size={18} />
                    ) : (
                        <Eye size={18} />
                    )}
                </button>
            </div>

            {error && (
                <p
                    id={`${id}-error`}
                    className="mt-2 text-sm text-red-400"
                    role="alert"
                >
                    {error}
                </p>
            )}
        </div>
    );
}
