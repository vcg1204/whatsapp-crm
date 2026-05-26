"use client";

import { useConversations } from "@/hooks/use-conversations";

export default function ConversationsPanel({
    onSelectConversation,
}: {
    onSelectConversation: (
        leadId: string
    ) => void;
}) {

    const { conversations } =
        useConversations();

    return (

        <div className="h-full rounded-[32px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl overflow-hidden flex flex-col">

            {/* HEADER */}
            <div className="h-[78px] px-6 border-b border-white/5 flex items-center justify-between shrink-0">

                <div>

                    <h2 className="text-xl font-semibold">
                        Conversations
                    </h2>

                    <p className="text-white/35 text-sm mt-1">
                        Live WhatsApp chats
                    </p>

                </div>

                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />

            </div>

            {/* LIST */}
            <div className="flex-1 overflow-auto p-3 space-y-2">

                {conversations.map((chat: any) => (

                    <button
                        key={chat.id}
                        onClick={() =>
                            onSelectConversation(
                                chat.lead.id
                            )
                        }
                        className="w-full rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 text-left p-4"
                    >

                        <div className="flex items-start justify-between gap-4">

                            {/* LEFT */}
                            <div className="flex gap-3 min-w-0">

                                {/* AVATAR */}
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 shrink-0" />

                                <div className="min-w-0">

                                    {/* NAME */}
                                    <h3 className="font-medium truncate">
                                        {chat.lead.name}
                                    </h3>

                                    {/* MESSAGE */}
                                    <p className="text-sm text-white/40 mt-1 truncate">
                                        {chat.message}
                                    </p>

                                </div>

                            </div>

                            {/* TIME */}
                            <span className="text-[11px] text-white/25 shrink-0">
                                {new Date(
                                    chat.createdAt
                                ).toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>

                        </div>

                    </button>

                ))}

            </div>

        </div>

    );
}