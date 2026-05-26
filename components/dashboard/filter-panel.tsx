"use client";

const priorityFilters = [
    "Hot",
    "Warm",
    "Cold",
];

const statusFilters = [
    "All Leads",
    "New",
    "Qualified",
    "Follow Up",
    "Negotiation",
    "Closed",
    "Incoming",
];

export default function FilterPanel({
    activeFilter,
    setActiveFilter,
}: {
    activeFilter: string;
    setActiveFilter: (value: string) => void;
}) {

    return (

        <div className="w-[240px] rounded-[32px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl overflow-hidden">

            <div className="p-4 space-y-6">

                {/* PRIORITY */}
                <div>

                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/25 mb-3 px-1">
                        Priority
                    </p>

                    <div className="space-y-2">

                        {priorityFilters.map((item) => {

                            const active =
                                activeFilter === item;

                            return (

                                <button
                                    key={item}
                                    onClick={() =>
                                        setActiveFilter(item)
                                    }
                                    className={`w-full h-9 rounded-2xl border text-left px-4 text-sm font-medium transition-all duration-300 ${active
                                            ? item === "Hot"
                                                ? "bg-red-500/15 border-red-500/20 text-red-300"
                                                : item === "Warm"
                                                    ? "bg-yellow-500/15 border-yellow-500/20 text-yellow-300"
                                                    : "bg-cyan-500/15 border-cyan-500/20 text-cyan-300"
                                            : "bg-white/[0.03] border-white/5 text-white/70 hover:bg-white/[0.05] hover:border-white/10 hover:text-white"
                                        }`}
                                >

                                    {item}

                                </button>

                            );

                        })}

                    </div>

                </div>

                {/* STATUS */}
                <div>

                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/25 mb-3 px-1">
                        Lead Status
                    </p>

                    <div className="space-y-2">

                        {statusFilters.map((item) => {

                            const active =
                                activeFilter === item;

                            return (

                                <button
                                    key={item}
                                    onClick={() =>
                                        setActiveFilter(item)
                                    }
                                    className={`w-full h-9 rounded-2xl border text-left px-4 text-sm font-medium transition-all duration-300 ${active
                                            ? "bg-cyan-500/15 border-cyan-500/20 text-cyan-300"
                                            : "bg-white/[0.03] border-white/5 text-white/70 hover:bg-white/[0.05] hover:border-white/10 hover:text-white"
                                        }`}
                                >

                                    {item}

                                </button>

                            );

                        })}

                    </div>

                </div>

            </div>

        </div>

    );
}