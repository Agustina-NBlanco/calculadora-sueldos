import AuthLayout from "@/components/auth/AuthLayout";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
    return (
        <AuthLayout
            title="Crear una cuenta"
            description="Registrate para guardar tus cálculos y configuraciones."
        >
            <RegisterForm />
        </AuthLayout>
    );
}
