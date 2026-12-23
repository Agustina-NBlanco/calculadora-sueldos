
export interface RegisterFormValues {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export type RegisterFormErrors = Partial<
    Record<keyof RegisterFormValues, string>
>;

export type RegisterFormTouched = Partial<
    Record<keyof RegisterFormValues, boolean>
>;

export interface PasswordRequirement {
    id: string;
    label: string;
    valid: boolean;
}
