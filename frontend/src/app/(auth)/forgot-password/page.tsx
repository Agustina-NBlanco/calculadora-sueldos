import AuthLayout from "@/components/auth/AuthLayout";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
    return (
        <AuthLayout
            title="Recuperar contraseña"
            description="Ingresá tu correo electrónico y te enviaremos instrucciones para restablecer tu contraseña."
        >
            <ForgotPasswordForm />
        </AuthLayout>
    );
}
