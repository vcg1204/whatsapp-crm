"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { useLeads } from "@/hooks/use-leads";

export default function AnalyticsPage() {

    const { leads } =
        useLeads();

    const totalRevenue =
        leads.reduce(
            (
                total: number,
                lead: any
            ) =>
                total +
                (lead.expectedValue ||
                    0),
            0
        );

    const hotLeads =
        leads.filter(
            (lead: any) =>
                lead.priority ===
                "Hot"
        ).length;

    const conversionRate =
        leads.length > 0
            ? Math.round(
                (hotLeads /
                    leads.length) *
                100
            )
            : 0;

    const pipelineStats = [
        "New",
        "Qualified",
        "Follow Up",
        "Negotiation",
        "Closed",
    ];

    return (

        <DashboardLayout>

            {/* HEADER */}
            <div className="mb-7">

                <h1 className="text-2xl font-semibold tracking-tight">
                    Analytics
                </h1>

                <p className="text-white/40 mt-2">
                    Track sales performance and lead insights
                </p>

            </div>

            {/* TOP CARDS */}
            <div className="grid grid-cols-4 gap-5 mb-7">

                <div className="rounded-[30px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl p-6">

                    <p className="text-sm text-white/40">
                        Total Leads
                    </p>

                    <h2 className="text-3xl font-semibold mt-4">
                        {leads.length}
                    </h2>

                </div>

                <div className="rounded-[30px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl p-6">

                    <p className="text-sm text-white/40">
                        Expected Revenue
                    </p>

                    <h2 className="text-3xl font-semibold mt-4 text-cyan-300">
                        ₹ {totalRevenue}
                    </h2>

                </div>

                <div className="rounded-[30px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl p-6">

                    <p className="text-sm text-white/40">
                        Hot Leads
                    </p>

                    <h2 className="text-3xl font-semibold mt-4 text-red-300">
                        {hotLeads}
                    </h2>

                </div>

                <div className="rounded-[30px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl p-6">

                    <p className="text-sm text-white/40">
                        Conversion Rate
                    </p>

                    <h2 className="text-3xl font-semibold mt-4 text-green-300">
                        {conversionRate}%
                    </h2>

                </div>

            </div>

            {/* PIPELINE DISTRIBUTION */}
            <div className="rounded-[32px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl overflow-hidden">

                {/* HEADER */}
                <div className="h-[78px] px-6 border-b border-white/5 flex items-center">

                    <div>

                        <h2 className="text-xl font-semibold">
                            Pipeline Distribution
                        </h2>

                        <p className="text-white/35 text-sm mt-1">
                            Lead stages overview
                        </p>

                    </div>

                </div>

                {/* CONTENT */}
                <div className="p-6 space-y-5">

                    {pipelineStats.map(
                        (stage) => {

                            const count =
                                leads.filter(
                                    (
                                        lead: any
                                    ) =>
                                        lead.stage ===
                                        stage
                                ).length;

                            const percentage =
                                leads.length >
                                    0
                                    ? (
                                        (count /
                                            leads.length) *
                                        100
                                    ).toFixed(
                                        0
                                    )
                                    : 0;

                            return (

                                <div
                                    key={stage}
                                >

                                    <div className="flex items-center justify-between mb-2">

                                        <p className="text-sm font-medium">
                                            {stage}
                                        </p>

                                        <p className="text-sm text-white/40">
                                            {
                                                count
                                            }{" "}
                                            Leads
                                        </p>

                                    </div>

                                    <div className="h-3 rounded-full bg-white/[0.04] overflow-hidden">

                                        <div
                                            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                                            style={{
                                                width: `${percentage}%`,
                                            }}
                                        />

                                    </div>

                                </div>

                            );
                        }
                    )}

                </div>

            </div>

        </DashboardLayout>

    );
}