"use client";

import { useState } from "react";

import AuthGuard from "@/components/auth/auth-guard";
import DashboardLayout from "@/components/layout/dashboard-layout";

import LeadsTable from "@/components/tables/leads-table";
import FilterPanel from "@/components/dashboard/filter-panel";

import { useLeads } from "@/hooks/use-leads";

export default function HomePage() {

    const { leads } = useLeads();

    const [selectedLead, setSelectedLead] =
        useState<any>(null);

    const [activeFilter, setActiveFilter] =
        useState("All Leads");

    const filteredLeads =
        leads.filter((lead: any) => {

            if (
                activeFilter ===
                "All Leads"
            ) {
                return true;
            }

            if (
                ["Hot", "Warm", "Cold"]
                    .includes(activeFilter)
            ) {
                return (
                    lead.priority ===
                    activeFilter
                );
            }

            return (
                lead.stage ===
                activeFilter
            );
        });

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

    return (

        <AuthGuard>

            <DashboardLayout>

                <div className="flex gap-5 h-full">

                    {/* FILTERS */}
                    <div className="w-[240px] shrink-0">

                        <FilterPanel
                            activeFilter={
                                activeFilter
                            }
                            setActiveFilter={
                                setActiveFilter
                            }
                        />

                    </div>

                    {/* MAIN */}
                    <div className="flex-1 overflow-auto pr-2">

                        {/* HEADER */}
                        <div className="mb-6">

                            <h1 className="text-2xl font-semibold tracking-tight">
                                Dashboard
                            </h1>

                            <p className="text-white/35 mt-1 text-sm">
                                Real-time WhatsApp CRM overview
                            </p>

                        </div>

                        {/* KPI ROW */}
                        <div className="grid grid-cols-4 gap-4 mb-6">

                            {/* CARD */}
                            <div className="rounded-[28px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl px-5 py-5">

                                <p className="text-xs uppercase tracking-[0.15em] text-white/30">
                                    Total Leads
                                </p>

                                <h2 className="text-3xl font-semibold mt-4">
                                    {leads.length}
                                </h2>

                            </div>

                            {/* CARD */}
                            <div className="rounded-[28px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl px-5 py-5">

                                <p className="text-xs uppercase tracking-[0.15em] text-white/30">
                                    Hot Leads
                                </p>

                                <h2 className="text-3xl font-semibold mt-4 text-red-300">

                                    {
                                        leads.filter(
                                            (
                                                lead: any
                                            ) =>
                                                lead.priority ===
                                                "Hot"
                                        ).length
                                    }

                                </h2>

                            </div>

                            {/* CARD */}
                            <div className="rounded-[28px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl px-5 py-5">

                                <p className="text-xs uppercase tracking-[0.15em] text-white/30">
                                    Revenue
                                </p>

                                <h2 className="text-3xl font-semibold mt-4 text-cyan-300">
                                    ₹ {totalRevenue}
                                </h2>

                            </div>

                            {/* CARD */}
                            <div className="rounded-[28px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl px-5 py-5">

                                <p className="text-xs uppercase tracking-[0.15em] text-white/30">
                                    Conversion
                                </p>

                                <h2 className="text-3xl font-semibold mt-4 text-green-300">
                                    64%
                                </h2>

                            </div>

                        </div>

                        {/* RECENT LEADS */}
                        <div className="rounded-[32px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl overflow-hidden">

                            {/* HEADER */}
                            <div className="h-[72px] px-6 border-b border-white/5 flex items-center justify-between">

                                <div>

                                    <h2 className="text-lg font-semibold">
                                        Recent Leads
                                    </h2>

                                    <p className="text-sm text-white/35 mt-1">
                                        Latest WhatsApp activity
                                    </p>

                                </div>

                            </div>

                            {/* TABLE */}
                            <LeadsTable
                                leads={
                                    filteredLeads
                                }
                                onSelectLead={
                                    setSelectedLead
                                }
                            />

                        </div>

                    </div>

                    {/* RIGHT DRAWER */}
                    {selectedLead && (

                        <div className="w-[400px] shrink-0 rounded-[32px] border border-white/10 bg-[#0b1220]/90 backdrop-blur-2xl overflow-hidden h-full">

                            {/* HEADER */}
                            <div className="p-6 border-b border-white/5 flex items-start justify-between">

                                <div>

                                    <h2 className="text-2xl font-semibold">
                                        {
                                            selectedLead.name
                                        }
                                    </h2>

                                    <p className="text-white/40 mt-1">
                                        {
                                            selectedLead.phone
                                        }
                                    </p>

                                </div>

                                <button
                                    onClick={() =>
                                        setSelectedLead(
                                            null
                                        )
                                    }
                                    className="w-10 h-10 rounded-2xl border border-white/10 hover:bg-white/[0.05] transition-all duration-300"
                                >
                                    ✕
                                </button>

                            </div>

                            {/* CONTENT */}
                            <div className="p-6 space-y-5">

                                {/* STAGE */}
                                <div>

                                    <p className="text-sm text-white/40 mb-2">
                                        Lead Stage
                                    </p>

                                    <select
                                        value={
                                            selectedLead.stage
                                        }
                                        onChange={(
                                            e
                                        ) => {

                                            const updatedStage =
                                                e
                                                    .target
                                                    .value;

                                            setSelectedLead(
                                                {
                                                    ...selectedLead,
                                                    stage: updatedStage,
                                                }
                                            );
                                        }}
                                        className="w-full h-11 rounded-2xl bg-[#0f172a] border border-white/10 px-4 outline-none text-white"
                                    >

                                        <option value="New">
                                            New
                                        </option>

                                        <option value="Qualified">
                                            Qualified
                                        </option>

                                        <option value="Follow Up">
                                            Follow Up
                                        </option>

                                        <option value="Negotiation">
                                            Negotiation
                                        </option>

                                        <option value="Closed">
                                            Closed
                                        </option>

                                        <option value="Incoming">
                                            Incoming
                                        </option>

                                    </select>

                                </div>

                                {/* PRIORITY */}
                                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">

                                    <p className="text-sm text-white/40 mb-2">
                                        Priority
                                    </p>

                                    <p className="font-medium">
                                        {
                                            selectedLead.priority
                                        }
                                    </p>

                                </div>

                                {/* REVENUE */}
                                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">

                                    <p className="text-sm text-white/40 mb-2">
                                        Expected Revenue
                                    </p>

                                    <p className="font-medium text-cyan-300">
                                        ₹{" "}
                                        {
                                            selectedLead.expectedValue
                                        }
                                    </p>

                                </div>

                            </div>

                        </div>

                    )}

                </div>

            </DashboardLayout>

        </AuthGuard>

    );
}