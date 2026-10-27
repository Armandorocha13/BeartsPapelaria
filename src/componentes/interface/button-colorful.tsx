import { Button } from "@/componentes/interface/button";
import { cn } from "@/bibliotecas/utilitarios";
import { ArrowUpRight } from "lucide-react";
import React from "react";

interface ButtonColorfulProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    label?: string;
    asChild?: boolean;
}

export function ButtonColorful({
    className,
    label,
    children,
    asChild,
    ...props
}: ButtonColorfulProps) {
    return (
        <Button
            asChild={asChild}
            className={cn(
                "h-10 px-6 rounded-2xl bg-[#D42637] hover:bg-[#B91C1C] text-white font-bold transition-all shadow-button active:scale-95 border-none",
                className
            )}
            {...props}
        >
            {asChild ? (
                children
            ) : (
                <div className="flex items-center justify-center gap-2">
                    <span>{label || children}</span>
                    <ArrowUpRight className="w-4 h-4" />
                </div>
            )}
        </Button>
    );
}
