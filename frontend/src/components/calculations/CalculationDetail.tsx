import type { SavedCalculation } from "@/features/calculations/types/calculation"
import CalculationDetailHeader from "./detail/CalculationDetailHeader";
import CalculationAmounts from "./detail/CalculationAmounts";
import CalculationHours from "./detail/CalculationHours";
import CalculationRates from "./detail/CalculationRates";
import CalculationDiscounts from "./detail/CalculationDiscounts";
import CalculationSettings from "./detail/CalculationSettings";

interface CalculationDetailProps {
    calculation: SavedCalculation
}

export default function CalculationDetail({ calculation }: CalculationDetailProps) {
    return (
        <div className="space-y-3 sm:space-y-6">
            <CalculationDetailHeader calculation={calculation} />

            {/* Resumen de importes */}
            <CalculationAmounts calculation={calculation} />

            {/* Detalles del cálculo */}
            <section className="grid gap-3 sm:gap-4 xl:grid-cols-2">

                {/* Resumen de horas */}
                <CalculationHours calculation={calculation} />

                {/* Tarifas aplicadas */}
                <CalculationRates calculation={calculation} />

                {/* Descuentos */}
                <CalculationDiscounts calculation={calculation} />

                {/* Configuración utilizada */}
                <CalculationSettings calculation={calculation} />

            </section>
        </div>
    )
}
