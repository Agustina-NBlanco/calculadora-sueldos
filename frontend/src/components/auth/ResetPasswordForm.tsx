"use client";

import Button from "@/components/ui/Button";
import PasswordField from "@/components/auth/fields/PasswordField";
import PasswordRequirements from "@/components/auth/PasswordRequirements";
import useResetPasswordForm from "@/features/auth/hooks/useResetPasswordForm";

export default function ResetPasswordForm() {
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
            <div>
                <PasswordField
                    id="password"
                    name="password"
                    label="Nueva contraseña"
                    placeholder="Ingresá tu nueva contraseña"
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
                label="Confirmar nueva contraseña"
                placeholder="Repetí tu nueva contraseña"
                value={values.confirmPassword}
                error={errors.confirmPassword}
                onChange={(value) =>
                    handleChange("confirmPassword", value)
                }
            />

            {errors.general && (
                <div
                    className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
                    role="alert"
                >
                    {errors.general}
                </div>
            )}

            <Button
                type="submit"
                variant="primary"
                disabled={isLoading}
                className="w-full py-3 text-base disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isLoading
                    ? "Restableciendo contraseña..."
                    : "Restablecer contraseña"}
            </Button>
        </form>
    );
}
