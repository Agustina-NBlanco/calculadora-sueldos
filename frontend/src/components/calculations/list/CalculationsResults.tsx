import { Calculator } from "lucide-react";
import Card from "@/components/ui/Card";

interface CalculationsResultsProps {
    hasResults: boolean;
    hasSavedCalculations: boolean;
    children: React.ReactNode;
}

export default function CalculationsResults({ hasResults, hasSavedCalculations, children }: CalculationsResultsProps) {
    if (hasResults) {
        return (
            <section className="space-y-3">
                {children}
            </section>
        );
    }

    return (
        <Card className="flex flex-col items-center py-12 text-center">
            <Calculator size={32} className="mb-4 text-violet-400" />

            <h2 className="text-lg font-semibold text-white">
                {hasSavedCalculations
                    ? "No encontramos resultados"
                    : "Todavía no tenés cálculos guardados"}
            </h2>

            <p className="mt-2 max-w-md text-sm text-zinc-400">
                {hasSavedCalculations
                    ? "Probá modificando la búsqueda o los filtros aplicados."
                    : "Cuando guardes tu primer cálculo, vas a poder consultarlo desde esta pantalla."}
            </p>
        </Card>
    );
}
