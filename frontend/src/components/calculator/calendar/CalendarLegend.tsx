interface LegendItemProps {
    label: string;
    className: string;
}

const LegendItem = ({ label, className }: LegendItemProps) => {
    return (
        <div className="flex items-center gap-2">
            <span aria-hidden="true" className={`h-3 w-3 rounded-full ${className}`} />
            <span>{label}</span>
        </div>
    );
};

export default function CalendarLegend() {
    return (
        <div
            aria-label="Referencias del calendario"
            className="mb-4 flex flex-wrap items-center justify-center gap-5 text-sm font-medium text-zinc-300 md:justify-start"
        >
            <LegendItem label="Normal" className="bg-zinc-500" />

            <LegendItem label="Domingo" className="bg-violet-500" />

            <LegendItem label="Feriado" className="bg-amber-400" />
        </div>
    );
}