const insights = [
    "Hot leads convert 42% faster.",
    "Follow-up delay reducing conversions.",
    "WhatsApp response time improved.",
];

export default function AIInsights() {
    return (
        <div className="rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl overflow-hidden">

            <div className="h-[78px] px-6 border-b border-white/10 flex items-center justify-between">

                <div>
                    <h2 className="text-xl font-semibold">
                        AI Insights
                    </h2>

                    <p className="text-white/40 text-sm mt-1">
                        Automated lead intelligence
                    </p>
                </div>

            </div>

            <div className="p-4 space-y-3">

                {insights.map((insight, index) => (

                    <div
                        key={index}
                        className="rounded-2xl border border-cyan-500/10 bg-cyan-500/[0.03] p-4"
                    >

                        <p className="text-sm leading-6 text-white/80">
                            {insight}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}