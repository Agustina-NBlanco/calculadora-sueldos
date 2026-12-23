"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import useForgotPasswordForm from "@/features/auth/hooks/useForgotPasswordForm";

export default function ForgotPasswordForm() {
    const {
        values,
        errors,
        isLoading,
        handleChange,
        handleSubmit,
    } = useForgotPasswordForm();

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
                    <p id="email-error" className="mt-1.5 text-sm text-red-400" role="alert">
                        {errors.email}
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
                {isLoading ? "Enviando instrucciones..." : "Enviar instrucciones"}
            </Button>

            <p className="text-center text-sm text-gray-400">
                ¿Recordaste tu contraseña?{" "}
                <Link
                    href="/login"
                    className="font-semibold text-violet-400 transition-colors hover:text-violet-300"
                >
                    Iniciá sesión
                </Link>
            </p>
        </form>
    );
}