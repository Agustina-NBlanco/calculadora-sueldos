import { useState } from "react";
import type { SubmitEvent } from "react";
import type { ForgotPasswordFormValues, ForgotPasswordFormErrors } from "@/features/auth/types/forgot-password.types";
import { validateEmail } from "@/utils/validations/auth";

const initialValues: ForgotPasswordFormValues = {
    email: "",
};

export default function useForgotPasswordForm() {
    const [values, setValues] = useState<ForgotPasswordFormValues>(initialValues);
    const [errors, setErrors] = useState<ForgotPasswordFormErrors>({});
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (field: keyof ForgotPasswordFormValues, value: string) => {
        setValues((prev) => ({
            ...prev,
            [field]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [field]: validateEmail(value),
            general: undefined,
        }));

        setIsSuccess(false);
    };

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        const validationErrors: ForgotPasswordFormErrors = {
            email: validateEmail(values.email),
        };

        const filteredErrors = Object.fromEntries(
            Object.entries(validationErrors).filter(
                ([, error]) => error !== undefined
            )
        ) as ForgotPasswordFormErrors;

        setErrors(filteredErrors);

        if (Object.keys(filteredErrors).length > 0) {
            return;
        }

        // Pendiente: conectar el servicio de recuperación de contraseña.
    };

    const resetForm = () => {
        setValues({ ...initialValues });
        setErrors({});
        setIsLoading(false);
        setIsSuccess(false);
    };

    return {
        values,
        errors,
        isLoading,
        isSuccess,
        handleChange,
        handleSubmit,
        resetForm,
        setErrors,
        setIsLoading,
        setIsSuccess,
    };
}