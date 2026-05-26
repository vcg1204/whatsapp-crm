"use client";

import { useLeads } from "@/hooks/use-leads";

const stages = [
    "New",
    "Qualified",
    "Follow Up",
    "Negotiation",
    "Closed",
];

export default function PipelineBoard() {

    const { leads } = useLeads();

    return (
        <div className="grid grid-cols-5 gap-5">

            {stages.map((stage) => (

                <div
                    key={stage}
                    className="rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl overflow-hidden"
                >

                    <div className="h-[70px] border-b border-white/10 px-5 flex items-center justify-between">

                        <h2 className="font-semibold">
                            {stage}
                        </h2>

                        <div className="w-7 h-7 rounded-full bg-cyan-500/15 border border-cyan-500/20 flex items-center justify-center text-xs text-cyan-300">
                            {
                                leads.filter(
                                    (lead: any) =>
                                        lead.stage === stage
                                ).length
                            }
                        </div>

                    </div>

                    <div className="p-4 space-y-4 min-h-[500px]">

                        {leads
                            .filter(
                                (lead: any) =>
                                    lead.stage === stage
                            )
                            .map((lead: any) => (

                                <div
                                    key={lead.id}
                                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:bg-white/[0.05] transition-all duration-300 cursor-pointer"
                                >

                                    <div className="flex items-center justify-between mb-4">

                                        <h3 className="font-medium">
                                            {lead.name}
                                        </h3>

                                        <span
                                            className={`px-2 py-1 rounded-full text-[10px] border ${lead.priority === "Hot"
                                                    ? "bg-red-500/15 text-red-300 border-red-500/20"
                                                    : lead.priority === "Warm"
                                                        ? "bg-yellow-500/15 text-yellow-300 border-yellow-500/20"
                                                        : "bg-cyan-500/15 text-cyan-300 border-cyan-500/20"
                                                }`}
                                        >
                                            {lead.priority}
                                        </span>

                                    </div>

                                    <p className="text-white/40 text-sm">
                                        {lead.phone}
                                    </p>

                                    <div className="mt-4 text-cyan-300 text-sm font-medium">
                                        ₹ {lead.expectedValue || 0}
                                    </div>

                                </div>

                            ))}

                    </div>

                </div>

            ))}

        </div>
    );
}