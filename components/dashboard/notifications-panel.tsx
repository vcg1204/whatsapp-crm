const notifications = [
    {
        title: "New lead assigned",
        desc: "Rahul Sharma assigned to Agent 2",
    },
    {
        title: "Follow-up overdue",
        desc: "Priya Mehta pending for 2 days",
    },
    {
        title: "Deal moved to Closed",
        desc: "Aman Verma converted successfully",
    },
];

export default function NotificationsPanel() {
    return (
        <div className="rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl overflow-hidden">

            <div className="h-[78px] px-6 border-b border-white/10 flex items-center justify-between">

                <div>
                    <h2 className="text-xl font-semibold">
                        Notifications
                    </h2>

                    <p className="text-white/40 text-sm mt-1">
                        CRM alerts and updates
                    </p>
                </div>

            </div>

            <div className="p-4 space-y-3">

                {notifications.map((item, index) => (

                    <div
                        key={index}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >

                        <h3 className="font-medium">
                            {item.title}
                        </h3>

                        <p className="text-white/40 text-sm mt-2">
                            {item.desc}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}