"use client";

import { useState } from "react";

export default function RegisterForm() {

    const [loading, setLoading] =
        useState(false);

    async function handleSubmit(
        e: React.FormEvent<HTMLFormElement>
    ) {

        e.preventDefault();

        setLoading(true);

        const formData = new FormData(
            e.currentTarget
        );

        await fetch("/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name: formData.get("name"),
                email: formData.get("email"),
                password: formData.get("password"),
            }),
        });

        alert("User created");

        setLoading(false);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4"
        >

            <input
                name="name"
                placeholder="Name"
                className="w-full h-12 px-4 rounded-2xl bg-[#0b1320] border border-white/10 outline-none"
            />

            <input
                name="email"
                placeholder="Email"
                className="w-full h-12 px-4 rounded-2xl bg-[#0b1320] border border-white/10 outline-none"
            />

            <input
                name="password"
                type="password"
                placeholder="Password"
                className="w-full h-12 px-4 rounded-2xl bg-[#0b1320] border border-white/10 outline-none"
            />

            <button
                disabled={loading}
                className="w-full h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/20"
            >
                {loading ? "Creating..." : "Create Account"}
            </button>

        </form>
    );
}