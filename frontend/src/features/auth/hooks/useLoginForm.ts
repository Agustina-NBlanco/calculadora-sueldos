import { useState } from "react";
import type { SubmitEvent } from "react";
import type { LoginFormValues, LoginFormErrors } from "@/features/auth/types/login.types";
import { validateEmail } from "@/utils/validations/auth";

const initialValues: LoginFormValues = {
    email: "",
    password: "",
};

export default function useLoginForm() {
    const [values, setValues] = useState<LoginFormValues>(initialValues);
    const [errors, setErrors] = useState<LoginFormErrors>({});
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (field: keyof LoginFormValues, value: string) => {
        setValues((prev) => ({
            ...prev,
            [field]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [field]: field === "email"
                ? validateEmail(value)
                : value.length > 0
                    ? undefined
                    : "La contraseña es obligatoria.",
            general: undefined,
        }));

        setIsSuccess(false);
    };

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        const validationErrors: LoginFormErrors = {
            email: validateEmail(values.email),
            password: values.password.length > 0
                ? undefined
                : "La contraseña es obligatoria.",
        };

        const filteredErrors = Object.fromEntries(
            Object.entries(validationErrors).filter(
                ([, error]) => error !== undefined
            )
        ) as LoginFormErrors;

        setErrors(filteredErrors);

        if (Object.keys(filteredErrors).length > 0) {
            return;
        }

        // Pendiente: conectar autenticación con el backend.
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