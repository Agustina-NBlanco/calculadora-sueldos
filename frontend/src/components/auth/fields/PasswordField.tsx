"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Input from "@/components/ui/Input";

interface PasswordFieldProps {
    id: string;
    name: string;
    label: string;
    value: string;
    placeholder: string;
    error?: string;
    autoComplete?: string;
    describedBy?: string;
    onChange: (value: string) => void;
}

export default function PasswordField({
    id,
    name,
    label,
    value,
    placeholder,
    error,
    autoComplete = "off",
    describedBy,
    onChange,
}: PasswordFieldProps) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div>
            <label
                htmlFor={id}
                className="mb-2 block text-sm font-medium text-gray-300"
            >
                {label}
            </label>

            <div className="relative">
                <Input
                    id={id}
                    name={name}
                    type={showPassword ? "text" : "password"}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    aria-invalid={!!error}
                    aria-describedby={
                        error ? `${id}-error` : describedBy
                    }
                    className={`w-full pr-12 ${error
                        ? "border-red-500 focus:border-red-500"
                        : ""
                        }`}
                />

                <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                        showPassword
                            ? "Ocultar contraseña"
                            : "Mostrar contraseña"
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500 transition-colors hover:text-white"
                >
                    {showPassword ? (
                        <EyeOff size={19} />
                    ) : (
                        <Eye size={19} />
                    )}
                </button>
            </div>

            {error && (
                <p id={`${id}-error`} className="mt-1.5 text-sm text-red-400" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}
