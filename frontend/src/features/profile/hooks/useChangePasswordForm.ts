"use client";

import { useState } from "react";
import type { ChangePasswordFormValues, ChangePasswordFormErrors, } from "@/features/profile/types/change-password.types";
import { validatePassword, validateConfirmPassword, } from "@/utils/validations/auth";

const initialValues: ChangePasswordFormValues = {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
};

export default function useChangePasswordForm() {
    const [values, setValues] =
        useState<ChangePasswordFormValues>(initialValues);

    const [errors, setErrors] = useState<ChangePasswordFormErrors>({});
    const [touched, setTouched] = useState<
        Partial<Record<keyof ChangePasswordFormValues, boolean>>
    >({});

    const [submitted, setSubmitted] = useState(false);
    const [success, setSuccess] = useState(false);

    const validateField = (
        field: keyof ChangePasswordFormValues,
        currentValues: ChangePasswordFormValues
    ): string | undefined => {
        switch (field) {
            case "currentPassword":
                if (!currentValues.currentPassword) {
                    return "Ingresá tu contraseña actual.";
                }
                return undefined;

            case "newPassword": {
                const passwordError = validatePassword(
                    currentValues.newPassword
                );

                if (passwordError) return passwordError;

                if (
                    currentValues.currentPassword &&
                    currentValues.newPassword === currentValues.currentPassword
                ) {
                    return "La nueva contraseña debe ser diferente a la actual.";
                }

                return undefined;
            }

            case "confirmPassword":
                return validateConfirmPassword(
                    currentValues.newPassword,
                    currentValues.confirmPassword
                );
        }
    };

    const updateField = (
        field: keyof ChangePasswordFormValues,
        value: string
    ) => {
        const updatedValues = {
            ...values,
            [field]: value,
        };

        setValues(updatedValues);

        const updatedErrors = { ...errors };

        if (touched[field] || submitted) {
            const error = validateField(field, updatedValues);

            if (error) {
                updatedErrors[field] = error;
            } else {
                delete updatedErrors[field];
            }
        }

        if (
            field === "newPassword" &&
            (touched.confirmPassword || submitted)
        ) {
            const error = validateField("confirmPassword", updatedValues);

            if (error) {
                updatedErrors.confirmPassword = error;
            } else {
                delete updatedErrors.confirmPassword;
            }
        }

        if (
            field === "currentPassword" &&
            (touched.newPassword || submitted)
        ) {
            const error = validateField("newPassword", updatedValues);

            if (error) {
                updatedErrors.newPassword = error;
            } else {
                delete updatedErrors.newPassword;
            }
        }

        setErrors(updatedErrors);
        setSuccess(false);
    };

    const handleBlur = (field: keyof ChangePasswordFormValues) => {
        setTouched((current) => ({
            ...current,
            [field]: true,
        }));

        setErrors((current) => {
            const error = validateField(field, values);

            if (error) {
                return {
                    ...current,
                    [field]: error,
                };
            }

            const updated = { ...current };
            delete updated[field];

            return updated;
        });
    };

    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        setSubmitted(true);

        const newErrors: ChangePasswordFormErrors = {};

        (
            Object.keys(values) as Array<keyof ChangePasswordFormValues>
        ).forEach((field) => {
            const error = validateField(field, values);

            if (error) {
                newErrors[field] = error;
            }
        });

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            setSuccess(false);
            return;
        }

        // Simulación frontend: todavía no se modifica ninguna contraseña.
        setSuccess(true);
        setValues(initialValues);
        setErrors({});
        setTouched({});
        setSubmitted(false);
    };

    const resetForm = () => {
        setValues({ ...initialValues });
        setErrors({});
        setTouched({});
        setSubmitted(false);
        setSuccess(false);
    };

    return {
        values,
        errors,
        success,
        updateField,
        handleBlur,
        handleSubmit,
        resetForm,
    };
}