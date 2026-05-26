"use client";

import { useState } from "react";

import DashboardLayout from "@/components/layout/dashboard-layout";
import ConversationsPanel from "@/components/dashboard/conversations-panel";
import ChatThread from "@/components/dashboard/chat-thread";

export default function ConversationsPage() {

    const [
        selectedLeadId,
        setSelectedLeadId,
    ] = useState<string>();

    return (

        <DashboardLayout>

            <div className="flex gap-6 h-full">

                {/* LEFT PANEL */}
                <div className="w-[340px] shrink-0">

                    <ConversationsPanel
                        onSelectConversation={
                            setSelectedLeadId
                        }
                    />

                </div>

                {/* CHAT */}
                <div className="flex-1">

                    <ChatThread
                        leadId={selectedLeadId}
                    />

                </div>

            </div>

        </DashboardLayout>

    );
}