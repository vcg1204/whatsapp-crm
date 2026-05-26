"use client";

import Sidebar from "@/components/navigation/sidebar";
import {
    Bell,
    Search,
} from "lucide-react";

export default function DashboardLayout({
    children,
    search,
    setSearch,
}: {
    children: React.ReactNode;
    search?: string;
    setSearch?: (
        value: string
    ) => void;
}) {

    return (
        <div className="h-screen bg-[#040816] text-white flex overflow-hidden">

            {/* SIDEBAR */}
            <Sidebar />

            {/* MAIN */}
            <div className="flex-1 flex flex-col overflow-hidden">

                {/* TOPBAR */}
                <div className="h-[78px] border-b border-white/10 bg-[#08101d]/60 backdrop-blur-2xl px-7 flex items-center justify-between">

                    {/* SEARCH */}
                    <div className="w-[380px] h-12 rounded-2xl border border-white/10 bg-white/[0.03] flex items-center px-4 gap-3">

                        <Search
                            size={18}
                            className="text-white/40"
                        />

                        <input
                            value={search || ""}
                            onChange={(e) =>
                                setSearch?.(
                                    e.target.value
                                )
                            }
                            placeholder="Search leads, phone..."
                            className="bg-transparent outline-none text-sm w-full placeholder:text-white/30"
                        />

                    </div>

                    {/* ACTIONS */}
                    <div className="flex items-center gap-4">

                        <button
                            onClick={async () => {

                                await fetch(
                                    "/api/logout",
                                    {
                                        method: "POST",
                                    }
                                );

                                window.location.href =
                                    "/login";

                            }}
                            className="px-5 h-11 rounded-2xl border border-white/10 bg-white/[0.03] text-sm"
                        >
                            Logout
                        </button>

                        <button className="w-12 h-12 rounded-2xl border border-white/10 bg-white/[0.03] flex items-center justify-center">

                            <Bell size={18} />

                        </button>

                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500" />

                    </div>

                </div>

                {/* PAGE CONTENT */}
                <div className="flex-1 overflow-auto p-7">

                    {children}

                </div>

            </div>

        </div>
    );
}