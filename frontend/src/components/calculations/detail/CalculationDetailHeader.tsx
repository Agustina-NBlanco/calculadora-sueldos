import type { SavedCalculation } from "@/features/calculations/types/calculation";
import { formatMoney } from "@/utils/currency";
import { MONTH_NAMES } from "@/constants/calendar";

interface CalculationDetailHeaderProps {
    calculation: SavedCalculation;
}

export default function CalculationDetailHeader({
    calculation,
}: CalculationDetailHeaderProps) {
    const formattedDate = new Intl.DateTimeFormat("es-AR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    }).format(new Date(calculation.createdAt));

    const currency = calculation.currency;

    return (
        <header>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight">
                        {calculation.name}
                    </h1>

                    <p className="mt-2 text-base text-zinc-300">
                        {MONTH_NAMES[calculation.month]} {calculation.year}
                        {" · "}
                        {currency}
                    </p>

                    <p className="mt-1 text-sm text-zinc-400">
                        Creado el {formattedDate}
                    </p>
                </div>

                <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 px-5 py-4 sm:min-w-52 sm:text-right">
                    <p className="text-sm text-zinc-400">
                        Total a cobrar
                    </p>

                    <p className="mt-1 text-2xl font-bold text-violet-400">
                        {formatMoney(calculation.finalAmountCents, currency)}
                    </p>
                </div>
            </div>
        </header>
    );
}