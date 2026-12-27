import Card from "@/components/ui/Card";

interface CalculationsSummaryProps {
    totalCalculations: number;
    latestPeriod: string;
}

export default function CalculationsSummary({ totalCalculations, latestPeriod }: CalculationsSummaryProps) {
    return (
        <section className="mb-6 grid gap-4 sm:grid-cols-2">
            <Card>
                <p className="text-sm text-zinc-400">
                    Cálculos guardados
                </p>

                <p className="mt-2 text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    {totalCalculations}
                </p>
            </Card>

            <Card>
                <p className="text-sm text-zinc-400">
                    Último período registrado
                </p>

                <p className="mt-2 text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    {latestPeriod}
                </p>
            </Card>
        </section>
    );
}
