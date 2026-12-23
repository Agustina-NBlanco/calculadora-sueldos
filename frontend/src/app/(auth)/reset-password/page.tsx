import AuthLayout from "@/components/auth/AuthLayout";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export default function ResetPasswordPage() {
    return (
        <AuthLayout
            title="Restablecer contraseña"
            description="Elegí una nueva contraseña para recuperar el acceso a tu cuenta."
        >
            <ResetPasswordForm />
        </AuthLayout>
    );
}
