
import {
    CalendarDays,
    Wallet,
    Percent,
    Bookmark,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

export default function FeaturesSection() {
    return (
        <section
            id="funcionalidades"
            className="relative px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 lg:mb-16">
                    <span className="text-sm font-semibold tracking-wider text-violet-400">
                        FUNCIONALIDADES
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Todo lo que necesitás para calcular tu sueldo
                    </h2>

                    <p className="mt-5 text-base leading-relaxed text-gray-400">
                        Herramientas simples para organizar tu jornada,
                        administrar tus tarifas y conocer cuánto deberías cobrar.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    <FeatureCard
                        icon={<CalendarDays size={22} />}
                        title="Control de horas"
                        description="Organizá tus jornadas y registrá las horas trabajadas en un calendario mensual."
                    />

                    <FeatureCard
                        icon={<Wallet size={22} />}
                        title="Configuración de tarifas"
                        description="Definí tus valores por hora normal, domingos y feriados."
                    />

                    <FeatureCard
                        icon={<Percent size={22} />}
                        title="Gestión de descuentos"
                        description="Incorporá descuentos porcentuales o importes fijos a tus cálculos."
                    />

                    <FeatureCard
                        icon={<Bookmark size={22} />}
                        title="Plantillas personalizadas"
                        description="Guardá tus configuraciones habituales y reutilizalas en nuevos cálculos."
                    />
                </div>
            </div>
        </section>
    );
}
