
"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import type { CurrencyCode } from "@/types/calculator";

interface CalculationsFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
    showFilters: boolean;
    onToggleFilters: () => void;
    selectedYear: string;
    onYearChange: (value: string) => void;
    selectedCurrency: "all" | CurrencyCode;
    onCurrencyChange: (value: "all" | CurrencyCode) => void;
    availableYears: number[];
    onClearFilters: () => void;
}

export default function CalculationsFilters({
    search,
    onSearchChange,
    showFilters,
    onToggleFilters,
    selectedYear,
    onYearChange,
    selectedCurrency,
    onCurrencyChange,
    availableYears,
    onClearFilters,
}: CalculationsFiltersProps) {
    return (
        <>
            <section className="mb-6 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                    />

                    <Input
                        type="search"
                        placeholder="Buscar por nombre, período o moneda..."
                        className="w-full pl-10"
                        value={search}
                        onChange={(event) =>
                            onSearchChange(event.target.value)
                        }
                    />
                </div>

                <button
                    type="button"
                    onClick={onToggleFilters}
                    aria-expanded={showFilters}
                    aria-controls="calculations-filters"
                    className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm transition ${showFilters
                            ? "border-violet-500/50 bg-violet-500/10 text-violet-300"
                            : "border-white/10 bg-[#0d1422] text-zinc-400 hover:border-violet-500/40 hover:text-white"
                        }`}
                >
                    <SlidersHorizontal size={16} />
                    Filtros
                </button>
            </section>

            {showFilters && (
                <section
                    id="calculations-filters"
                    className="mb-6 rounded-xl border border-white/10 bg-[#0d1422] p-4"
                >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                        <div className="flex-1">
                            <label
                                htmlFor="filterYear"
                                className="mb-2 block text-xs font-medium text-zinc-400"
                            >
                                Año
                            </label>

                            <Select
                                id="filterYear"
                                value={selectedYear}
                                onChange={(event) =>
                                    onYearChange(event.target.value)
                                }
                                className="w-full"
                            >
                                <option value="all">Todos los años</option>

                                {availableYears.map((year) => (
                                    <option
                                        key={year}
                                        value={year.toString()}
                                    >
                                        {year}
                                    </option>
                                ))}
                            </Select>
                        </div>

                        <div className="flex-1">
                            <label
                                htmlFor="filterCurrency"
                                className="mb-2 block text-xs font-medium text-zinc-400"
                            >
                                Moneda
                            </label>

                            <Select
                                id="filterCurrency"
                                value={selectedCurrency}
                                onChange={(event) =>
                                    onCurrencyChange(
                                        event.target.value as "all" | CurrencyCode
                                    )
                                }
                                className="w-full"
                            >
                                <option value="all">Todas las monedas</option>
                                <option value="ARS">Peso argentino (ARS)</option>
                                <option value="USD">Dólar estadounidense (USD)</option>
                                <option value="EUR">Euro (EUR)</option>
                            </Select>
                        </div>

                        <button
                            type="button"
                            onClick={onClearFilters}
                            className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-zinc-400 transition hover:border-violet-500/40 hover:text-white"
                        >
                            Limpiar filtros
                        </button>
                    </div>
                </section>
            )}
        </>
    );
}
