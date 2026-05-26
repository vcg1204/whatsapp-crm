"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    LayoutDashboard,
    Users,
    MessageSquare,
    CheckCheck,
    BarChart3,
    Brain,
} from "lucide-react";

const items = [
    {
        label: "Dashboard",
        href: "/",
        icon: LayoutDashboard,
    },
    {
        label: "Leads",
        href: "/leads",
        icon: Users,
    },
    {
        label: "Conversations",
        href: "/conversations",
        icon: MessageSquare,
    },
    {
        label: "Pipeline",
        href: "/pipeline",
        icon: CheckCheck,
    },
    {
        label: "Analytics",
        href: "/analytics",
        icon: BarChart3,
    },
    {
        label: "Settings",
        href: "/settings",
        icon: Brain,
    },
];

export default function Sidebar() {

    const pathname = usePathname();

    return (

        <div className="relative z-50 w-[78px] overflow-visible border-r border-white/10 bg-[#081120]/80 backdrop-blur-2xl flex flex-col items-center py-5 shrink-0">

            {/* LOGO */}
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-400 to-purple-500 mb-8 shadow-xl shadow-cyan-500/20" />

            {/* NAVIGATION */}
            <div className="flex flex-col gap-3 overflow-visible">

                {items.map((item) => {

                    const active =
                        pathname === item.href;

                    const Icon =
                        item.icon;

                    return (

                        <Link
                            key={item.label}
                            href={item.href}
                            className={`group relative flex items-center justify-center w-12 h-12 rounded-2xl transition-all duration-300 overflow-visible ${active
                                    ? "bg-cyan-500/15 border border-cyan-500/20 text-cyan-300 shadow-lg shadow-cyan-500/10"
                                    : "text-white/50 hover:text-white hover:bg-white/[0.05]"
                                }`}
                        >

                            {/* ICON */}
                            <Icon
                                size={20}
                                strokeWidth={2.2}
                            />

                            {/* TOOLTIP */}
                            <div className="absolute left-[72px] top-1/2 -translate-y-1/2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[99999]">

                                <div className="px-3 py-2 rounded-xl border border-white/10 bg-[#0b1220] text-sm text-white shadow-2xl whitespace-nowrap backdrop-blur-xl">

                                    {item.label}

                                </div>

                            </div>

                        </Link>

                    );

                })}

            </div>

            {/* PROFILE */}
            <div className="mt-auto">

                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 via-sky-400 to-purple-500 shadow-xl shadow-cyan-500/20 border border-white/10" />

            </div>

        </div>

    );
}