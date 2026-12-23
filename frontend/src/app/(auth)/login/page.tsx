import AuthLayout from "@/components/auth/AuthLayout";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
    return (
        <AuthLayout
            title="Iniciar sesión"
            description="Ingresá a tu cuenta para acceder a tus cálculos y configuraciones."
        >
            <LoginForm />
        </AuthLayout>
    );
}
