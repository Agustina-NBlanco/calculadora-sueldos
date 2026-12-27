export interface ResetPasswordFormValues {
    password: string;
    confirmPassword: string;
}

export interface ResetPasswordFormErrors {
    password?: string;
    confirmPassword?: string;
    general?: string;
}