"use client";

import { useChat } from "@/hooks/use-chat";
import { useState, useEffect, useRef } from "react";

export default function ChatThread({
    leadId,
}: {
    leadId?: string;
}) {

    const { messages } =
        useChat(leadId);

    const [message, setMessage] =
        useState("");

    const bottomRef =
        useRef<HTMLDivElement>(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
        });

    }, [messages]);

    async function sendMessage() {

        if (!message || !leadId)
            return;

        await fetch(
            "/api/send-message",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json",
                },
                body: JSON.stringify({
                    leadId,
                    message,
                }),
            }
        );

        setMessage("");
    }

    if (!leadId) {

        return (

            <div className="h-full rounded-[32px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl flex items-center justify-center text-white/35">

                Select a conversation

            </div>

        );
    }

    return (

        <div className="h-full rounded-[32px] border border-white/10 bg-[#0b1220]/80 backdrop-blur-2xl overflow-hidden flex flex-col">

            {/* HEADER */}
            <div className="h-[78px] px-6 border-b border-white/5 flex items-center justify-between shrink-0">

                <div className="flex items-center gap-4">

                    {/* AVATAR */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500" />

                    <div>

                        <h2 className="font-semibold">
                            Customer Chat
                        </h2>

                        <p className="text-sm text-green-400">
                            Online
                        </p>

                    </div>

                </div>

            </div>

            {/* MESSAGES */}
            <div className="flex-1 overflow-auto p-6 space-y-5">

                {messages.map(
                    (message: any) => (

                        <div
                            key={message.id}
                            className={`flex ${message.sender ===
                                    "customer"
                                    ? "justify-start"
                                    : "justify-end"
                                }`}
                        >

                            <div
                                className={`max-w-[70%] rounded-3xl px-5 py-4 ${message.sender ===
                                        "customer"
                                        ? "bg-white/[0.04] border border-white/10"
                                        : "bg-cyan-500/15 border border-cyan-500/20"
                                    }`}
                            >

                                <p className="text-sm leading-6 text-white/90">
                                    {message.message}
                                </p>

                                <p className="text-[11px] text-white/30 mt-2">
                                    {new Date(
                                        message.createdAt
                                    ).toLocaleTimeString(
                                        [],
                                        {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        }
                                    )}
                                </p>

                            </div>

                        </div>

                    )
                )}

                <div ref={bottomRef} />

            </div>

            {/* INPUT */}
            <div className="p-5 border-t border-white/5 flex gap-3 shrink-0">

                <input
                    value={message}
                    onChange={(e) =>
                        setMessage(
                            e.target.value
                        )
                    }
                    placeholder="Type message..."
                    className="flex-1 h-12 rounded-2xl bg-white/[0.03] border border-white/10 px-4 outline-none text-sm"
                />

                <button
                    onClick={sendMessage}
                    className="px-6 rounded-2xl bg-cyan-500/15 border border-cyan-500/20 text-cyan-300 hover:bg-cyan-500/20 transition-all duration-300"
                >

                    Send

                </button>

            </div>

        </div>

    );
}