export interface ChangePasswordFormValues {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

export type ChangePasswordFormErrors = Partial<
    Record<keyof ChangePasswordFormValues, string>
>;