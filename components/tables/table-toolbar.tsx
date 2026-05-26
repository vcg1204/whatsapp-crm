"use client";

import Button from "@/components/ui/button";

interface TableToolbarProps {
    title: string;
    subtitle?: string;
    search?: string;
    setSearch?: (
        value: string
    ) => void;
}

export default function TableToolbar({
    title,
    subtitle,
    search,
    setSearch,
}: TableToolbarProps) {

    return (

        <div className="h-[78px] px-6 border-b border-white/5 flex items-center justify-between gap-5">

            {/* LEFT */}
            <div>

                <h2 className="text-xl font-semibold tracking-tight">
                    {title}
                </h2>

                {subtitle && (

                    <p className="text-sm text-white/35 mt-1">
                        {subtitle}
                    </p>

                )}

            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">

                {/* SEARCH */}
                <div className="w-[260px] h-11 rounded-2xl border border-white/10 bg-white/[0.03] px-4 flex items-center transition-all duration-300 hover:bg-white/[0.05]">

                    <input
                        value={search || ""}
                        onChange={(e) =>
                            setSearch?.(
                                e.target.value
                            )
                        }
                        placeholder="Search..."
                        className="bg-transparent outline-none text-sm w-full placeholder:text-white/30"
                    />

                </div>

                {/* BUTTON */}
                <Button variant="secondary">

                    Export

                </Button>

            </div>

        </div>

    );
}