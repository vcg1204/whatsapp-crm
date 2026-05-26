"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { useLeads } from "@/hooks/use-leads";

const stages = [
    "New",
    "Qualified",
    "Follow Up",
    "Negotiation",
    "Closed",
];

export default function PipelinePage() {

    const { leads } =
        useLeads();

    return (

        <DashboardLayout>

            {/* HEADER */}
            <div className="mb-7">

                <h1 className="text-2xl font-semibold tracking-tight">
                    Sales Pipeline
                </h1>

                <p className="text-white/40 mt-2">
                    Manage your lead flow visually
                </p>

            </div>

            {/* BOARD */}
            <div className="grid grid-cols-5 gap-5 h-[calc(100vh-220px)]">

                {stages.map((stage) => {

                    const stageLeads =
                        leads.filter(
                            (lead: any) =>
                                lead.stage ===
                                stage
                        );

                    return (

                        <div
                            key={stage}
                            className="rounded-[32px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl overflow-hidden flex flex-col"
                        >

                            {/* HEADER */}
                            <div className="h-[72px] px-5 border-b border-white/5 flex items-center justify-between shrink-0">

                                <div>

                                    <h2 className="font-semibold">
                                        {stage}
                                    </h2>

                                    <p className="text-xs text-white/35 mt-1">
                                        {
                                            stageLeads.length
                                        }{" "}
                                        Leads
                                    </p>

                                </div>

                                <div className="w-8 h-8 rounded-2xl bg-cyan-500/15 border border-cyan-500/20 flex items-center justify-center text-xs text-cyan-300">

                                    {
                                        stageLeads.length
                                    }

                                </div>

                            </div>

                            {/* LEADS */}
                            <div className="flex-1 overflow-auto p-3 space-y-3">

                                {stageLeads.map(
                                    (lead: any) => (

                                        <div
                                            key={lead.id}
                                            className="rounded-3xl border border-white/5 bg-white/[0.03] hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300 p-4 cursor-pointer"
                                        >

                                            {/* TOP */}
                                            <div className="flex items-start justify-between gap-3">

                                                <div>

                                                    <h3 className="font-medium">
                                                        {lead.name}
                                                    </h3>

                                                    <p className="text-sm text-white/40 mt-1">
                                                        {lead.phone}
                                                    </p>

                                                </div>

                                                <span
                                                    className={`px-2 py-1 rounded-full text-[10px] border ${lead.priority ===
                                                            "Hot"
                                                            ? "bg-red-500/15 border-red-500/20 text-red-300"
                                                            : lead.priority ===
                                                                "Warm"
                                                                ? "bg-yellow-500/15 border-yellow-500/20 text-yellow-300"
                                                                : "bg-cyan-500/15 border-cyan-500/20 text-cyan-300"
                                                        }`}
                                                >

                                                    {
                                                        lead.priority
                                                    }

                                                </span>

                                            </div>

                                            {/* REVENUE */}
                                            <div className="mt-4 flex items-center justify-between">

                                                <p className="text-xs text-white/35">
                                                    Expected Revenue
                                                </p>

                                                <p className="text-sm font-medium text-cyan-300">
                                                    ₹{" "}
                                                    {lead.expectedValue ||
                                                        0}
                                                </p>

                                            </div>

                                        </div>

                                    )
                                )}

                            </div>

                        </div>

                    );

                })}

            </div>

        </DashboardLayout>

    );
}