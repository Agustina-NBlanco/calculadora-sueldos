import Link from "next/link";

export default function HeroSection() {
    return (
        <section
            id="inicio"
            className="relative flex min-h-[620px] items-center justify-center overflow-hidden px-5 pt-28 pb-16 sm:min-h-[680px] sm:px-6 sm:pb-20 lg:min-h-[720px]"
        >
            <div className="pointer-events-none absolute inset-0 md:hidden lg:block">
                <div className="absolute top-[-180px] left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[130px]" />

                <div className="absolute top-1/2 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-4xl text-center">
                <span className="mb-8 inline-flex items-center rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-xs font-medium tracking-wider text-violet-300">
                    TU JORNADA, TUS NÚMEROS
                </span>

                <h1 className="text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                    Calculá tu sueldo de forma{" "}
                    <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                        simple y precisa.
                    </span>
                </h1>

                <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
                    Organizá tus horas trabajadas, configurá tus tarifas y
                    calculá cuánto deberías cobrar cada mes. Todo en un solo
                    lugar.
                </p>

                <div className="mt-10">
                    <Link
                        href="/calculator"
                        className="inline-flex rounded-full bg-violet-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition-all hover:-translate-y-0.5 hover:bg-violet-500"
                    >
                        Comenzar a calcular
                    </Link>
                </div>
            </div>
        </section>
    );
}
