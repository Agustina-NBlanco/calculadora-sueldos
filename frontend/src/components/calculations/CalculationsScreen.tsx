"use client";

import { useState } from "react";
import CalculationCard from "@/components/calculations/CalculationCard";
import CalculationsSummary from "@/components/calculations/list/CalculationsSummary";
import CalculationsFilters from "@/components/calculations/list/CalculationsFilters";
import CalculationsResults from "@/components/calculations/list/CalculationsResults";
import { mockCalculations } from "@/features/calculations/data/mockCalculations";
import { MONTH_NAMES } from "@/constants/calendar";
import type { CurrencyCode } from "@/types/calculator";

export default function CalculationsScreen() {
    const [search, setSearch] = useState("");
    const [showFilters, setShowFilters] = useState(false);
    const [selectedYear, setSelectedYear] = useState("all");
    const [selectedCurrency, setSelectedCurrency] =
        useState<"all" | CurrencyCode>("all");

    const availableYears = Array.from(
        new Set(mockCalculations.map((calculation) => calculation.year))
    ).sort((a, b) => b - a);

    const latestCalculation = [...mockCalculations].sort(
        (a, b) => b.year - a.year || b.month - a.month
    )[0];

    const filteredCalculations = mockCalculations.filter((calculation) => {
        const searchValue = search.trim().toLowerCase();

        const searchableText = [
            calculation.name,
            MONTH_NAMES[calculation.month],
            calculation.year.toString(),
            calculation.currency,
        ]
            .join(" ")
            .toLowerCase();

        const matchesSearch = searchableText.includes(searchValue);

        const matchesYear =
            selectedYear === "all" ||
            calculation.year.toString() === selectedYear;

        const matchesCurrency =
            selectedCurrency === "all" ||
            calculation.currency === selectedCurrency;

        return matchesSearch && matchesYear && matchesCurrency;
    });

    const handleClearFilters = () => {
        setSelectedYear("all");
        setSelectedCurrency("all");
    };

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

                <CalculationsSummary
                    totalCalculations={mockCalculations.length}
                    latestPeriod={
                        latestCalculation
                            ? `${MONTH_NAMES[latestCalculation.month]} ${latestCalculation.year}`
                            : "Sin registros"
                    }
                />

                <CalculationsFilters
                    search={search}
                    onSearchChange={setSearch}
                    showFilters={showFilters}
                    onToggleFilters={() =>
                        setShowFilters((current) => !current)
                    }
                    selectedYear={selectedYear}
                    onYearChange={setSelectedYear}
                    selectedCurrency={selectedCurrency}
                    onCurrencyChange={setSelectedCurrency}
                    availableYears={availableYears}
                    onClearFilters={handleClearFilters}
                />

                <CalculationsResults
                    hasResults={filteredCalculations.length > 0}
                    hasSavedCalculations={mockCalculations.length > 0}
                >
                    {filteredCalculations.map((calculation) => (
                        <CalculationCard
                            key={calculation.id}
                            calculation={calculation}
                        />
                    ))}
                </CalculationsResults>
            </div>
        </div>
    );
}
