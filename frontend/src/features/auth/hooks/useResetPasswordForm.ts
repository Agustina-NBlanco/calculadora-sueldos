import { useState } from "react";
import type { SubmitEvent } from "react";
import type { ResetPasswordFormValues, ResetPasswordFormErrors } from "@/features/auth/types/reset-password.types";
import { validatePassword, validateConfirmPassword, getPasswordRequirements } from "@/utils/validations/auth";

const initialValues: ResetPasswordFormValues = {
    password: "",
    confirmPassword: "",
};

export default function useResetPasswordForm() {
    const [values, setValues] = useState<ResetPasswordFormValues>(initialValues);
    const [errors, setErrors] = useState<ResetPasswordFormErrors>({});
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (field: keyof ResetPasswordFormValues, value: string) => {
        const updatedValues = {
            ...values,
            [field]: value,
        };

        setValues(updatedValues);

        setErrors((prev) => ({
            ...prev,
            password: validatePassword(updatedValues.password),
            confirmPassword: updatedValues.confirmPassword
                ? validateConfirmPassword(
                    updatedValues.password,
                    updatedValues.confirmPassword
                )
                : undefined,
            general: undefined,
        }));

        setIsSuccess(false);
    };

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        const validationErrors: ResetPasswordFormErrors = {
            password: validatePassword(values.password),
            confirmPassword: validateConfirmPassword(
                values.password,
                values.confirmPassword
            ),
        };

        const filteredErrors = Object.fromEntries(
            Object.entries(validationErrors).filter(
                ([, error]) => error !== undefined
            )
        ) as ResetPasswordFormErrors;

        setErrors(filteredErrors);

        if (Object.keys(filteredErrors).length > 0) {
            return;
        }

        // Pendiente: conectar el servicio de restablecimiento de contraseña.
    };

    const resetForm = () => {
        setValues({ ...initialValues });
        setErrors({});
        setIsLoading(false);
        setIsSuccess(false);
    };

    const passwordRequirements = getPasswordRequirements(values.password);

    return {
        values,
        errors,
        isLoading,
        isSuccess,
        passwordRequirements,
        handleChange,
        handleSubmit,
        resetForm,
        setErrors,
        setIsLoading,
        setIsSuccess,
    };
}