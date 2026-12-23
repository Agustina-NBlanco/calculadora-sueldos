
"use client"

import { useState } from "react"
import { Search, Calculator, SlidersHorizontal } from "lucide-react"
import Card from "@/components/ui/Card"
import Input from "@/components/ui/Input"
import Select from "@/components/ui/Select"
import CalculationCard from "@/components/calculations/CalculationCard"
import { mockCalculations } from "@/features/calculations/data/mockCalculations"
import { MONTH_NAMES } from "@/constants/calendar"
import type { CurrencyCode } from "@/types/calculator"

export default function CalculationsScreen() {
    const [search, setSearch] = useState("")
    const [showFilters, setShowFilters] = useState(false)
    const [selectedYear, setSelectedYear] = useState("all")
    const [selectedCurrency, setSelectedCurrency] =
        useState<"all" | CurrencyCode>("all")

    const availableYears = Array.from(
        new Set(mockCalculations.map((calculation) => calculation.year))
    ).sort((a, b) => b - a)

    const latestCalculation = [...mockCalculations].sort(
        (a, b) => b.year - a.year || b.month - a.month
    )[0]

    const filteredCalculations = mockCalculations.filter((calculation) => {
        const searchValue = search.trim().toLowerCase()

        const searchableText = [
            calculation.name,
            MONTH_NAMES[calculation.month],
            calculation.year.toString(),
            calculation.currency,
        ]
            .join(" ")
            .toLowerCase()

        const matchesSearch = searchableText.includes(searchValue)

        const matchesYear =
            selectedYear === "all" ||
            calculation.year.toString() === selectedYear

        const matchesCurrency =
            selectedCurrency === "all" ||
            calculation.currency === selectedCurrency

        return matchesSearch && matchesYear && matchesCurrency
    })

    return (
        <div className="min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-[1600px]">
                <header className="mb-8">
                    <h1 className="text-3xl font-semibold tracking-tight">
                        Mis cálculos
                    </h1>

                    <p className="mt-2 text-sm text-zinc-400">
                        Consultá los resultados de tus cálculos anteriores.
                    </p>
                </header>

                <section className="mb-6 grid gap-4 sm:grid-cols-2">
                    <Card>
                        <p className="text-sm text-zinc-400">
                            Cálculos guardados
                        </p>

                        <p className="mt-2 text-2xl font-semibold leading-tight text-white sm:text-3xl">
                            {mockCalculations.length}
                        </p>
                    </Card>

                    <Card>
                        <p className="text-sm text-zinc-400">
                            Último período registrado
                        </p>

                        <p className="mt-2 text-2xl font-semibold leading-tight text-white sm:text-3xl">
                            {latestCalculation
                                ? `${MONTH_NAMES[latestCalculation.month]} ${latestCalculation.year}`
                                : "Sin registros"}
                        </p>
                    </Card>
                </section>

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
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowFilters((current) => !current)}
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
                                        setSelectedYear(event.target.value)
                                    }
                                    className="w-full"
                                >
                                    <option value="all">Todos los años</option>

                                    {availableYears.map((year) => (
                                        <option key={year} value={year.toString()}>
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
                                        setSelectedCurrency(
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

                            <button type="button" onClick={() => {
                                setSelectedYear("all")
                                setSelectedCurrency("all")
                            }}
                                className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-zinc-400 transition hover:border-violet-500/40 hover:text-white"
                            >
                                Limpiar filtros
                            </button>
                        </div>
                    </section>
                )}

                {filteredCalculations.length > 0 ? (
                    <section className="space-y-3">
                        {filteredCalculations.map((calculation) => (
                            <CalculationCard
                                key={calculation.id}
                                calculation={calculation}
                            />
                        ))}
                    </section>
                ) : (
                    <Card className="flex flex-col items-center py-12 text-center">
                        <Calculator
                            size={32}
                            className="mb-4 text-violet-400"
                        />

                        <h2 className="text-lg font-semibold text-white">
                            {mockCalculations.length === 0
                                ? "Todavía no tenés cálculos guardados"
                                : "No encontramos resultados"}
                        </h2>

                        <p className="mt-2 max-w-md text-sm text-zinc-400">
                            {mockCalculations.length === 0
                                ? "Cuando guardes tu primer cálculo, vas a poder consultarlo desde esta pantalla."
                                : "Probá modificando la búsqueda o los filtros aplicados."}
                        </p>
                    </Card>
                )}
            </div>
        </div>
    )
}
