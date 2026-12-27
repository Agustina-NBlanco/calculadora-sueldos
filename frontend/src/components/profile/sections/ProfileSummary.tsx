import Card from "@/components/ui/Card";

interface ProfileSummaryProps {
    name: string;
    email: string;
}

export default function ProfileSummary({ name, email }: ProfileSummaryProps) {
    const initial = name.trim().charAt(0).toUpperCase() || "U";

    return (
        <Card>
            <div className="flex flex-col items-center gap-4 py-5 text-center sm:flex-row sm:text-left">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-violet-600 text-3xl font-semibold text-white">
                    {initial}
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-white">
                        {name}
                    </h2>

                    <p className="mt-1 text-sm text-zinc-400">
                        {email}
                    </p>
                </div>
            </div>
        </Card>
    );
}
