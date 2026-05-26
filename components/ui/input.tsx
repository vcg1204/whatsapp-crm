"use client";

import { InputHTMLAttributes } from "react";

interface InputProps
    extends InputHTMLAttributes<HTMLInputElement> { }

export default function Input({
    className = "",
    ...props
}: InputProps) {

    return (

        <input
            {...props}
            className={`
                w-full h-11
                rounded-2xl
                border border-white/10
                bg-white/[0.03]
                px-4
                text-sm text-white
                placeholder:text-white/30
                outline-none

                transition-all duration-300

                hover:bg-white/[0.05]
                focus:border-cyan-500/20
                focus:bg-white/[0.05]

                ${className}
            `}
        />

    );
}