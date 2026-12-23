"use client";

import { useState } from "react";
import {
    Eye,
    EyeOff,
    LockKeyhole,
    Check,
    Circle,
} from "lucide-react";

import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import Button from "@/components/ui/Button";
import useChangePasswordForm from "@/features/profile/hooks/useChangePasswordForm";
import { getPasswordRequirements } from "@/utils/validations/auth";

interface PasswordFieldProps {
    id: string;
    label: string;
    value: string;
    error?: string;
    autoComplete: string;
    onChange: (value: string) => void;
    onBlur: () => void;
}

function PasswordField({
    id,
    label,
    value,
    error,
    autoComplete,
    onChange,
    onBlur,
}: PasswordFieldProps) {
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
                >
                    {error}
                </p>
            )}
        </div>
    );
}

export default function ChangePasswordForm() {
    const [isExpanded, setIsExpanded] = useState(false);

    const {
        values,
        errors,
        success,
        updateField,
        handleBlur,
        handleSubmit,
        resetForm,
    } = useChangePasswordForm();

    const requirements = getPasswordRequirements(values.newPassword);

    const handleCancel = () => {
        resetForm();
        setIsExpanded(false);
    };

    return (
        <Card>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardHeader
                    icon={<LockKeyhole size={19} />}
                    title="Seguridad de la cuenta"
                    description="Mantené tu cuenta protegida."
                />

                {!isExpanded && (
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={() => setIsExpanded(true)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                        <LockKeyhole size={16} />
                        Cambiar contraseña
                    </Button>
                )}
            </div>

            {isExpanded && (
                <form
                    onSubmit={handleSubmit}
                    className="mt-6 space-y-5"
                    noValidate
                >
                    <PasswordField
                        id="currentPassword"
                        label="Contraseña actual"
                        value={values.currentPassword}
                        error={errors.currentPassword}
                        autoComplete="current-password"
                        onChange={(value) => updateField("currentPassword", value)}
                        onBlur={() => handleBlur("currentPassword")}
                    />

                    <PasswordField
                        id="newPassword"
                        label="Nueva contraseña"
                        value={values.newPassword}
                        error={errors.newPassword}
                        autoComplete="new-password"
                        onChange={(value) => updateField("newPassword", value)}
                        onBlur={() => handleBlur("newPassword")}
                    />

                    <div className="rounded-lg border border-white/10 bg-[#080d18]/60 p-4">
                        <p className="mb-3 text-sm font-medium text-zinc-300">
                            La contraseña debe contener:
                        </p>

                        <ul className="space-y-2">
                            {requirements.map((requirement) => (
                                <li
                                    key={requirement.id}
                                    className={`flex items-center gap-2 text-sm ${requirement.valid
                                        ? "text-emerald-400"
                                        : "text-zinc-500"
                                        }`}
                                >
                                    {requirement.valid ? (
                                        <Check size={15} />
                                    ) : (
                                        <Circle size={15} />
                                    )}

                                    {requirement.label}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <PasswordField
                        id="confirmPassword"
                        label="Confirmar nueva contraseña"
                        value={values.confirmPassword}
                        error={errors.confirmPassword}
                        autoComplete="new-password"
                        onChange={(value) => updateField("confirmPassword", value)}
                        onBlur={() => handleBlur("confirmPassword")}
                    />

                    {success && (
                        <div
                            role="status"
                            className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-400"
                        >
                            El formulario fue validado correctamente. El cambio
                            real estará disponible al conectar el backend.
                        </div>
                    )}

                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={handleCancel}
                            className="w-full sm:w-auto"
                        >
                            Cancelar
                        </Button>

                        <Button
                            type="submit"
                            className="w-full sm:w-auto"
                        >
                            Actualizar contraseña
                        </Button>
                    </div>
                </form>
            )}
        </Card>
    );
}