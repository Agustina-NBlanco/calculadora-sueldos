
import type {
    RegisterFormValues,
    RegisterFormErrors,
    PasswordRequirement,
} from "@/features/auth/types/register.types";

// Validar nombre
export function validateName(name: string): string | undefined {
    const value = name.trim();

    if (!value) {
        return "El nombre es obligatorio.";
    }

    // Permitir letras Unicode, espacios, guiones y apóstrofes.
    if (!/^[\p{L}\s'-]+$/u.test(value)) {
        return "El nombre solo puede contener letras.";
    }

    const letters = value.match(/\p{L}/gu) ?? [];

    if (letters.length < 3) {
        return "El nombre debe tener al menos 3 letras.";
    }

    return undefined;
}

// Validar correo electrónico
export function validateEmail(email: string): string | undefined {
    const value = email.trim();

    if (!value) {
        return "El correo electrónico es obligatorio.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailRegex.test(value)) {
        return "Ingresá un correo electrónico válido.";
    }

    return undefined;
}

// Obtener requisitos de contraseña
export function getPasswordRequirements(
    password: string
): PasswordRequirement[] {
    return [
        {
            id: "length",
            label: "Al menos 8 caracteres",
            valid: password.length >= 8,
        },
        {
            id: "uppercase",
            label: "Una letra mayúscula",
            valid: /[A-Z]/.test(password),
        },
        {
            id: "lowercase",
            label: "Una letra minúscula",
            valid: /[a-z]/.test(password),
        },
        {
            id: "number",
            label: "Un número",
            valid: /[0-9]/.test(password),
        },
        {
            id: "special",
            label: "Un carácter especial",
            valid: /[^A-Za-z0-9\s]/.test(password),
        },
    ];
}

// Validar contraseña
export function validatePassword(password: string): string | undefined {
    if (!password) {
        return "La contraseña es obligatoria.";
    }

    const requirements = getPasswordRequirements(password);

    if (requirements.some((requirement) => !requirement.valid)) {
        return "La contraseña no cumple todos los requisitos.";
    }

    return undefined;
}

// Validar confirmación de contraseña
export function validateConfirmPassword(
    password: string,
    confirmPassword: string
): string | undefined {
    if (!confirmPassword) {
        return "Confirmá tu contraseña.";
    }

    if (password !== confirmPassword) {
        return "Las contraseñas no coinciden.";
    }

    return undefined;
}

// Validar formulario completo
export function validateRegisterForm(
    values: RegisterFormValues
): RegisterFormErrors {
    const errors: RegisterFormErrors = {
        name: validateName(values.name),
        email: validateEmail(values.email),
        password: validatePassword(values.password),
        confirmPassword: validateConfirmPassword(
            values.password,
            values.confirmPassword
        ),
    };

    return Object.fromEntries(
        Object.entries(errors).filter(([, error]) => error !== undefined)
    ) as RegisterFormErrors;
}
