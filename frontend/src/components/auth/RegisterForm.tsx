"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, CheckCircle2 } from "lucide-react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import PasswordRequirements from "@/components/auth/PasswordRequirements";

import useRegisterForm from "@/features/auth/hooks/useRegisterForm";

export default function RegisterForm() {
    const {
        values,
        errors,
        submitted,
        passwordRequirements,
        handleChange,
        handleSubmit,
    } = useRegisterForm();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <form
            className="space-y-5"
            onSubmit={handleSubmit}
            autoComplete="off"
            noValidate
        >
            {/* Nombre */}
            <div>
                <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-gray-300"
                >
                    Nombre completo
                </label>

                <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Tu nombre"
                    autoComplete="off"
                    value={values.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={`w-full ${errors.name ? "border-red-500 focus:border-red-500" : ""
                        }`}
                />

                {errors.name && (
                    <p
                        id="name-error"
                        className="mt-1.5 text-sm text-red-400"
                        role="alert"
                    >
                        {errors.name}
                    </p>
                )}
            </div>

            {/* Correo electrónico */}
            <div>
                <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-300"
                >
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

            {/* Contraseña */}
            <div>
                <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-gray-300"
                >
                    Contraseña
                </label>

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
                        aria-describedby={
                            values.password ? "password-requirements" : undefined
                        }
                        className={`w-full pr-12 ${errors.password
                                ? "border-red-500 focus:border-red-500"
                                : ""
                            }`}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                            showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                        }
                        className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500 transition-colors hover:text-white"
                    >
                        {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                </div>

                {/* Requisitos dinámicos */}
                {values.password.length > 0 && (
                    <PasswordRequirements
                        requirements={passwordRequirements}
                    />
                )}

                {errors.password && !values.password && (
                    <p className="mt-1.5 text-sm text-red-400" role="alert">
                        {errors.password}
                    </p>
                )}
            </div>

            {/* Confirmar contraseña */}
            <div>
                <label
                    htmlFor="confirmPassword"
                    className="mb-2 block text-sm font-medium text-gray-300"
                >
                    Confirmar contraseña
                </label>

                <div className="relative">
                    <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Repetí tu contraseña"
                        autoComplete="off"
                        value={values.confirmPassword}
                        onChange={(e) =>
                            handleChange("confirmPassword", e.target.value)
                        }
                        aria-invalid={!!errors.confirmPassword}
                        aria-describedby={
                            errors.confirmPassword
                                ? "confirm-password-error"
                                : undefined
                        }
                        className={`w-full pr-12 ${errors.confirmPassword
                                ? "border-red-500 focus:border-red-500"
                                : ""
                            }`}
                    />

                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                            showConfirmPassword
                                ? "Ocultar contraseña"
                                : "Mostrar contraseña"
                        }
                        className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500 transition-colors hover:text-white"
                    >
                        {showConfirmPassword ? (
                            <EyeOff size={19} />
                        ) : (
                            <Eye size={19} />
                        )}
                    </button>
                </div>

                {errors.confirmPassword && (
                    <p
                        id="confirm-password-error"
                        className="mt-1.5 text-sm text-red-400"
                        role="alert"
                    >
                        {errors.confirmPassword}
                    </p>
                )}
            </div>

            {/* Confirmación visual */}
            {submitted && (
                <div
                    className="flex items-start gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-400"
                    role="status"
                >
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />

                    <p>
                        ¡Perfecto! Todos los datos son válidos. El registro estará
                        disponible cuando conectemos el backend.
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