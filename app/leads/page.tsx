"use client";

import { useState } from "react";

import DashboardLayout from "@/components/layout/dashboard-layout";
import LeadsTable from "@/components/tables/leads-table";
import AddLeadForm from "@/components/leads/add-lead-form";
import TableToolbar from "@/components/tables/table-toolbar";

import { useLeads } from "@/hooks/use-leads";

export default function LeadsPage() {

    const { leads } = useLeads();

    const [search, setSearch] =
        useState("");

    const filteredLeads =
        leads.filter((lead: any) => {

            return (
                lead.name
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )

                ||

                lead.phone
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )
            );
        });

    return (

        <DashboardLayout>

            <div className="space-y-6">

                {/* TABLE */}
                <div className="rounded-[32px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl overflow-hidden">

                    {/* TOOLBAR */}
                    <TableToolbar
                        title="Leads"
                        subtitle="Manage and track your WhatsApp leads"
                        search={search}
                        setSearch={setSearch}
                    />

                    {/* ADD LEAD */}
                    <div className="p-6 border-b border-white/5">

                        <AddLeadForm />

                    </div>

                    {/* TABLE */}
                    <div className="p-6 pt-0">

                        <LeadsTable
                            leads={filteredLeads}
                        />

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );
}