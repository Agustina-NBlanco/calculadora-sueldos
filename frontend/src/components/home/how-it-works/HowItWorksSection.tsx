import { CalendarDays, SlidersHorizontal, Calculator } from "lucide-react";
import StepCard from "./StepCard";

export default function HowItWorksSection() {
    return (
        <section
            id="como-funciona"
            className="relative px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 lg:mb-16">
                    <span className="text-sm font-semibold tracking-wider text-violet-400">
                        CÓMO FUNCIONA
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Calcular tu sueldo nunca fue tan sencillo
                    </h2>

                    <p className="mt-5 text-base leading-relaxed text-gray-400">
                        Tres simples pasos para organizar tu jornada y conocer
                        cuánto deberías cobrar.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    <StepCard
                        number="01"
                        icon={<CalendarDays size={22} />}
                        title="Registrá tus horas"
                        description="Seleccioná los días trabajados en el calendario y cargá las horas correspondientes a cada jornada."
                    />

                    <StepCard
                        number="02"
                        icon={<SlidersHorizontal size={22} />}
                        title="Configurá tus tarifas"
                        description="Definí tus valores por hora normal, domingos y feriados. También podés agregar descuentos."
                    />

                    <StepCard
                        number="03"
                        icon={<Calculator size={22} />}
                        title="Obtené tu resultado"
                        description="Consultá el total de horas, el sueldo bruto, los descuentos aplicados y el importe final."
                    />
                </div>
            </div>
        </section>
    );
}
