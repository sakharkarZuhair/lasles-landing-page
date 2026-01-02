import React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

const Button = ({
  variant = "primary",
  children,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold transition-all duration-300 ease-out cursor-pointer",

        // Primary (Filled)
        variant === "primary" && "bg-[#F53838] text-white hover:bg-[#e53030]",

        // Outline
        variant === "outline" &&
          "border border-[#F53855] text-[#F53855] bg-transparent",

        // Ghost
        variant === "ghost" &&
          "text-[#0B132A] bg-transparent hover:bg-[#0B132A]/5 focus:ring-[#0B132A]/30",

        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
