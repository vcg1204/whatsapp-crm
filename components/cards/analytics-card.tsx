interface AnalyticsCardProps {
    title: string;
    value: string;
    growth: string;
}

export default function AnalyticsCard({
    title,
    value,
    growth,
}: AnalyticsCardProps) {
    return (
        <div className="rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6">

            <div className="flex items-center justify-between mb-5">

                <div>
                    <p className="text-white/40 text-sm">
                        {title}
                    </p>

                    <h2 className="text-3xl font-semibold mt-2">
                        {value}
                    </h2>
                </div>

                <div className="px-3 py-1 rounded-full text-xs bg-cyan-500/15 border border-cyan-500/20 text-cyan-300">
                    {growth}
                </div>

            </div>

            <div className="h-[120px] rounded-2xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/5 flex items-end p-4 gap-2">

                {[40, 65, 30, 80, 55, 90, 70].map((h, i) => (
                    <div
                        key={i}
                        style={{ height: `${h}%` }}
                        className="flex-1 rounded-xl bg-cyan-400/70"
                    />
                ))}

            </div>

        </div>
    );
}