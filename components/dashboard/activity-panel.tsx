const activities = [
    {
        title: "New WhatsApp lead received",
        time: "2 min ago",
    },
    {
        title: "Lead moved to Qualified",
        time: "10 min ago",
    },
    {
        title: "Follow-up reminder triggered",
        time: "25 min ago",
    },
];

export default function ActivityPanel() {
    return (
        <div className="rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6">

            <div className="flex items-center justify-between mb-6">

                <div>
                    <h2 className="text-xl font-semibold">
                        Live Activity
                    </h2>

                    <p className="text-white/40 text-sm mt-1">
                        Realtime CRM events
                    </p>
                </div>

                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />

            </div>

            <div className="space-y-4">

                {activities.map((activity, index) => (

                    <div
                        key={index}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >

                        <div className="flex items-start justify-between gap-4">

                            <div>

                                <p className="font-medium">
                                    {activity.title}
                                </p>

                                <p className="text-white/40 text-sm mt-2">
                                    {activity.time}
                                </p>

                            </div>

                            <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2" />

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}