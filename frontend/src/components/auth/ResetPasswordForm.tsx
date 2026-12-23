"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import PasswordRequirements from "@/components/auth/PasswordRequirements";
import useResetPasswordForm from "@/features/auth/hooks/useResetPasswordForm";

export default function ResetPasswordForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        values,
        errors,
        isLoading,
        passwordRequirements,
        handleChange,
        handleSubmit,
    } = useResetPasswordForm();

    return (
        <form className="space-y-5" onSubmit={handleSubmit} autoComplete="off" noValidate>
            {/* New Password */}
            <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-300">
                    Nueva contraseña
                </label>

                <div className="relative">
                    <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Ingresá tu nueva contraseña"
                        autoComplete="off"
                        value={values.password}
                        onChange={(e) => handleChange("password", e.target.value)}
                        aria-invalid={!!errors.password}
                        aria-describedby={values.password ? "password-requirements" : undefined}
                        className={`w-full pr-12 ${errors.password ? "border-red-500 focus:border-red-500" : ""}`}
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

                {values.password.length > 0 && (
                    <PasswordRequirements requirements={passwordRequirements} />
                )}

                {errors.password && !values.password && (
                    <p className="mt-1.5 text-sm text-red-400" role="alert">
                        {errors.password}
                    </p>
                )}
            </div>

            {/* Confirm Password */}
            <div>
                <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-gray-300">
                    Confirmar nueva contraseña
                </label>

                <div className="relative">
                    <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Repetí tu nueva contraseña"
                        autoComplete="off"
                        value={values.confirmPassword}
                        onChange={(e) => handleChange("confirmPassword", e.target.value)}
                        aria-invalid={!!errors.confirmPassword}
                        aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined}
                        className={`w-full pr-12 ${errors.confirmPassword ? "border-red-500 focus:border-red-500" : ""
                            }`}
                    />

                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={showConfirmPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                        className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500 transition-colors hover:text-white"
                    >
                        {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                </div>

                {errors.confirmPassword && (
                    <p id="confirm-password-error" className="mt-1.5 text-sm text-red-400" role="alert">
                        {errors.confirmPassword}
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
                {isLoading ? "Restableciendo contraseña..." : "Restablecer contraseña"}
            </Button>
        </form>
    );
}