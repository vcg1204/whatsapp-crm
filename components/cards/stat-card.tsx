interface StatCardProps {
    title: string;
    value: string;
}

export default function StatCard({
    title,
    value,
}: StatCardProps) {
    return (
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6">

            <div className="text-white/40 text-sm mb-4">
                {title}
            </div>

            <div className="text-4xl font-semibold tracking-tight">
                {value}
            </div>

        </div>
    );
}