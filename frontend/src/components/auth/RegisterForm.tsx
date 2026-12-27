"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import PasswordRequirements from "@/components/auth/PasswordRequirements";
import PasswordField from "@/components/auth/fields/PasswordField";
import useRegisterForm from "@/features/auth/hooks/useRegisterForm";
import FormField from "@/components/auth/fields/FormField";

export default function RegisterForm() {
    const { values, errors, submitted, passwordRequirements, handleChange, handleSubmit, } = useRegisterForm();

    return (
        <form className="space-y-5" onSubmit={handleSubmit} autoComplete="off" noValidate>
            <FormField
                id="name"
                name="name"
                label="Nombre completo"
                placeholder="Tu nombre"
                value={values.name}
                error={errors.name}
                onChange={(value) => handleChange("name", value)}
            />

            <FormField
                id="email"
                name="email"
                type="email"
                label="Correo electrónico"
                placeholder="correo@ejemplo.com"
                value={values.email}
                error={errors.email}
                onChange={(value) => handleChange("email", value)}
            />

            <div>
                <PasswordField
                    id="password"
                    name="password"
                    label="Contraseña"
                    placeholder="Ingresá tu contraseña"
                    value={values.password}
                    error={!values.password ? errors.password : undefined}
                    describedBy={
                        values.password
                            ? "password-requirements"
                            : undefined
                    }
                    onChange={(value) => handleChange("password", value)}
                />

                {values.password.length > 0 && (
                    <PasswordRequirements
                        requirements={passwordRequirements}
                    />
                )}
            </div>

            <PasswordField
                id="confirmPassword"
                name="confirmPassword"
                label="Confirmar contraseña"
                placeholder="Repetí tu contraseña"
                value={values.confirmPassword}
                error={errors.confirmPassword}
                onChange={(value) =>
                    handleChange("confirmPassword", value)
                }
            />

            {submitted && (
                <div
                    className="flex items-start gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-400"
                    role="status"
                >
                    <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0"
                    />

                    <p>
                        ¡Perfecto! Todos los datos son válidos. El registro
                        estará disponible cuando conectemos el backend.
                    </p>
                </div>
            )}

            <Button
                type="submit"
                variant="primary"
                className="w-full py-3 text-base"
            >
                Crear cuenta
            </Button>

            <p className="text-center text-sm text-gray-400">
                ¿Ya tenés una cuenta?{" "}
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
