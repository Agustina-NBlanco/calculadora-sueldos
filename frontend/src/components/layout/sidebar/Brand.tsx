import { Calculator } from "lucide-react";
import Link from "next/link";

export default function Brand() {
    return (
        <Link href="/calculator" className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600">
                <Calculator size={22} />
            </div>

            <div>
                <h1 className="text-lg font-semibold text-white">
                    CalculaTuSueldo
                </h1>

                <p className="text-sm text-zinc-400">
                    Tu trabajo, tu cálculo.
                </p>
            </div>
        </Link>
    );
}