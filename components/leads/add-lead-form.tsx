"use client";

import { useState } from "react";

export default function AddLeadForm() {
    const [loading, setLoading] = useState(false);

    async function handleSubmit(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        setLoading(true);

        const formData = new FormData(e.currentTarget);

        const payload = {
            name: formData.get("name"),
            phone: formData.get("phone"),
            status: formData.get("priority"),
            stage: formData.get("stage"),
            priority: formData.get("priority"),
            source: "Manual",
        };

        await fetch("/api/leads", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

    }

    return (
        <form
            onSubmit={handleSubmit}
            className="grid grid-cols-5 gap-3 mb-7"
        >

            <input
                name="name"
                placeholder="Lead name"
                className="w-full h-12 px-4 rounded-2xl bg-white/[0.03] border border-white/10 outline-none"
                required
            />

            <input
                name="phone"
                placeholder="Phone"
                className="w-full h-12 px-4 rounded-2xl bg-white/[0.03] border border-white/10 outline-none"
                required
            />

            <select
                name="priority"
                className="h-12 px-4 rounded-2xl bg-[#0b1320] border border-white/10 outline-none"
            >
                <option>Hot</option>
                <option>Warm</option>
                <option>Cold</option>
            </select>

            <select
                name="stage"
                className="h-12 px-4 rounded-2xl bg-[#0b1320] border border-white/10 outline-none"
            >
                <option>New</option>
                <option>Qualified</option>
                <option>Follow Up</option>
                <option>Negotiation</option>
                <option>Closed</option>
                <option>Lost</option>
            </select>

            <button
                disabled={loading}
                className="h-12 px-5 rounded-2xl bg-cyan-500/20 border border-cyan-400/20"
            >
                {loading ? "Adding..." : "Add Lead"}
            </button>

        </form>
    );
}