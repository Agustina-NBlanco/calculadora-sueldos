import { MONTH_NAMES } from "@/constants/calendar";

interface CalculatorHeaderProps {
    month: number;
    year: number;
    onPreviousMonth: () => void;
    onNextMonth: () => void;
}

export default function CalculatorHeader({
    month,
    year,
    onPreviousMonth,
    onNextMonth,
}: CalculatorHeaderProps) {
    return (

        <header className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
            <div className="min-w-0">
                <h1 className="text-3xl font-semibold tracking-tight">
                    Nueva calculadora
                </h1>

                <p className="mt-2 text-sm text-zinc-400">
                    Completá los datos, registrá tus horas y obtené tu
                    sueldo mensual.
                </p>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 lg:flex lg:shrink-0">
                <div className="min-w-0 rounded-lg border border-white/10 bg-[#0d1422] px-3 py-2.5 lg:px-4">
                    <p className="text-sm text-zinc-400">
                        Período
                    </p>

                    <p className="truncate text-sm font-medium text-white">
                        {MONTH_NAMES[month]} {year}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onPreviousMonth}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0d1422] text-zinc-400 transition hover:border-violet-500/50 hover:text-white"
                    aria-label="Mes anterior"
                >
                    ←
                </button>

                <button
                    type="button"
                    onClick={onNextMonth}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0d1422] text-zinc-400 transition hover:border-violet-500/50 hover:text-white"
                    aria-label="Mes siguiente"
                >
                    →
                </button>

                <button
                    type="button"
                    className="col-span-full rounded-lg bg-violet-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-violet-500 lg:col-span-auto lg:py-2.5"
                >
                    Guardar cálculo
                </button>
            </div>
        </header>

    );
}