"use client";

import { ButtonHTMLAttributes } from "react";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {

  variant?:
  | "primary"
  | "secondary"
  | "ghost";

  children: React.ReactNode;
}

export default function Button({
  variant = "secondary",
  children,
  className = "",
  ...props
}: ButtonProps) {

  const variants = {

    primary:
      "bg-cyan-500/15 border border-cyan-500/20 text-cyan-300 hover:bg-cyan-500/20",

    secondary:
      "bg-white/[0.03] border border-white/10 text-white/80 hover:bg-white/[0.05] hover:border-white/15",

    ghost:
      "text-white/50 hover:text-white hover:bg-white/[0.03]",
  };

  return (

    <button
      {...props}
      className={`
                h-11 px-5 rounded-2xl
                transition-all duration-300
                text-sm font-medium
                ${variants[variant]}
                ${className}
            `}
    >

      {children}

    </button>

  );
}