"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import useLoginForm from "@/features/auth/hooks/useLoginForm";

export default function LoginForm() {
    const [showPassword, setShowPassword] = useState(false);

    const {
        values,
        errors,
        isLoading,
        handleChange,
        handleSubmit,
    } = useLoginForm();

    return (
        <form className="space-y-5" onSubmit={handleSubmit} autoComplete="off" noValidate>
            {/* Email */}
            <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">
                    Correo electrónico
                </label>

                <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="correo@ejemplo.com"
                    autoComplete="off"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`w-full ${errors.email ? "border-red-500 focus:border-red-500" : ""
                        }`}
                />

                {errors.email && (
                    <p
                        id="email-error"
                        className="mt-1.5 text-sm text-red-400"
                        role="alert"
                    >
                        {errors.email}
                    </p>
                )}
            </div>

            {/* Password */}
            <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                    <label
                        htmlFor="password"
                        className="block text-sm font-medium text-gray-300"
                    >
                        Contraseña
                    </label>

                    <Link
                        href="/forgot-password"
                        className="text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
                    >
                        ¿Olvidaste tu contraseña?
                    </Link>
                </div>

                <div className="relative">
                    <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Ingresá tu contraseña"
                        autoComplete="off"
                        value={values.password}
                        onChange={(e) => handleChange("password", e.target.value)}
                        aria-invalid={!!errors.password}
                        aria-describedby={errors.password ? "password-error" : undefined}
                        className={`w-full pr-12 ${errors.password ? "border-red-500 focus:border-red-500" : ""
                            }`}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                        className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500 transition-colors hover:text-white"
                    >
                        {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                </div>

                {errors.password && (
                    <p
                        id="password-error"
                        className="mt-1.5 text-sm text-red-400"
                        role="alert"
                    >
                        {errors.password}
                    </p>
                )}
            </div>

            {/* General error */}
            {errors.general && (
                <div
                    className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
                    role="alert"
                >
                    {errors.general}
                </div>
            )}

            {/* Submit */}
            <Button
                type="submit"
                variant="primary"
                disabled={isLoading}
                className="w-full py-3 text-base disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
            </Button>

            <p className="text-center text-sm text-gray-400">
                ¿Todavía no tenés una cuenta?{" "}
                <Link
                    href="/register"
                    className="font-semibold text-violet-400 transition-colors hover:text-violet-300"
                >
                    Registrate
                </Link>
            </p>
        </form>
    );
}