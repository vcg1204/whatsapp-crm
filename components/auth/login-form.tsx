"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {

    const router = useRouter();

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

        const response = await fetch(
            "/api/login",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json",
                },
                body: JSON.stringify({
                    email: formData.get("email"),
                    password:
                        formData.get("password"),
                }),
            }
        );

        if (response.ok) {

            router.push("/");

        } else {

            alert("Invalid credentials");

        }

        setLoading(false);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4"
        >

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
                {loading ? "Signing in..." : "Login"}
            </button>

        </form>
    );
}