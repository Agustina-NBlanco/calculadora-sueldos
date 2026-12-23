
import { useState } from "react";
import type { SubmitEvent } from "react";

import type {
    RegisterFormValues,
    RegisterFormErrors,
    RegisterFormTouched,
} from "@/features/auth/types/register.types";

import {
    validateName,
    validateEmail,
    validatePassword,
    validateConfirmPassword,
    validateRegisterForm,
    getPasswordRequirements,
} from "@/utils/validations/auth";

const initialValues: RegisterFormValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
};

export default function useRegisterForm() {
    const [values, setValues] = useState<RegisterFormValues>(initialValues);
    const [errors, setErrors] = useState<RegisterFormErrors>({});
    const [touched, setTouched] = useState<RegisterFormTouched>({});
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (field: keyof RegisterFormValues, value: string) => {
        const updatedValues = {
            ...values,
            [field]: value,
        };

        setValues(updatedValues);

        setTouched((prev) => ({
            ...prev,
            [field]: true,
        }));

        const error =
            field === "name"
                ? validateName(value)
                : field === "email"
                    ? validateEmail(value)
                    : field === "password"
                        ? validatePassword(value)
                        : validateConfirmPassword(
                            updatedValues.password,
                            updatedValues.confirmPassword
                        );

        setErrors((prev) => ({
            ...prev,
            [field]: error,
            ...(field === "password" && touched.confirmPassword
                ? {
                    confirmPassword: validateConfirmPassword(
                        updatedValues.password,
                        updatedValues.confirmPassword
                    ),
                }
                : {}),
        }));

        setSubmitted(false);
    };

    // Validar todos los campos al enviar.
    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        const validationErrors = validateRegisterForm(values);

        setErrors(validationErrors);

        setTouched({
            name: true,
            email: true,
            password: true,
            confirmPassword: true,
        });

        setSubmitted(Object.keys(validationErrors).length === 0);
    };

    const resetForm = () => {
        setValues({ ...initialValues });
        setErrors({});
        setTouched({});
        setSubmitted(false);
    };

    const passwordRequirements = getPasswordRequirements(values.password);

    return {
        values,
        errors,
        touched,
        submitted,
        passwordRequirements,
        handleChange,
        handleSubmit,
        resetForm,
    };
}
