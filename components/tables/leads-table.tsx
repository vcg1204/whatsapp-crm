interface Lead {
    id?: string;
    name: string;
    phone: string;
    status: string;
    stage: string;
    priority?: string;
    expectedValue?: number;
    source?: string;
}

interface LeadsTableProps {
    leads: Lead[];
    onSelectLead?: (
        lead: Lead
    ) => void;
}

export default function LeadsTable({
    leads,
    onSelectLead,
}: LeadsTableProps) {

    return (

        <div className="overflow-hidden">

            {/* TABLE HEADER */}
            <div className="grid grid-cols-[1.3fr_1fr_0.8fr_1fr_1fr] px-6 py-4 text-[11px] uppercase tracking-[0.15em] text-white/30 border-b border-white/5 sticky top-0 bg-[#0b1220]/95 backdrop-blur-xl z-10">

                <div>Name</div>
                <div>Phone</div>
                <div>Priority</div>
                <div>Stage</div>
                <div>Revenue</div>

            </div>

            {/* TABLE BODY */}
            <div>

                {leads?.map((lead) => (

                    <button
                        key={lead.id}
                        onClick={() =>
                            onSelectLead?.(
                                lead
                            )
                        }
                        className="grid grid-cols-[1.3fr_1fr_0.8fr_1fr_1fr] w-full text-left px-6 py-4 border-b border-white/[0.04] items-center hover:bg-white/[0.03] transition-all duration-200"
                    >

                        {/* NAME */}
                        <div>

                            <p className="font-medium text-[15px]">
                                {lead.name}
                            </p>

                            <p className="text-xs text-white/30 mt-1">
                                {lead.source ||
                                    "WhatsApp"}
                            </p>

                        </div>

                        {/* PHONE */}
                        <div className="text-sm text-white/60">

                            {lead.phone}

                        </div>

                        {/* PRIORITY */}
                        <div>

                            <span
                                className={`px-3 py-1 rounded-full text-[11px] border ${lead.priority ===
                                        "Hot"
                                        ? "bg-red-500/15 border-red-500/20 text-red-300"
                                        : lead.priority ===
                                            "Warm"
                                            ? "bg-yellow-500/15 border-yellow-500/20 text-yellow-300"
                                            : "bg-cyan-500/15 border-cyan-500/20 text-cyan-300"
                                    }`}
                            >

                                {lead.priority ||
                                    "Cold"}

                            </span>

                        </div>

                        {/* STAGE */}
                        <div>

                            <span className="px-3 py-1 rounded-full text-[11px] bg-white/[0.03] border border-white/10 text-white/70">

                                {lead.stage}

                            </span>

                        </div>

                        {/* REVENUE */}
                        <div className="text-sm font-medium text-cyan-300">

                            ₹{" "}
                            {lead.expectedValue ||
                                0}

                        </div>

                    </button>

                ))}

                {/* EMPTY */}
                {leads?.length === 0 && (

                    <div className="py-16 flex flex-col items-center justify-center text-center">

                        <p className="text-white/40 text-sm">
                            No leads found
                        </p>

                    </div>

                )}

            </div>

        </div>

    );
}