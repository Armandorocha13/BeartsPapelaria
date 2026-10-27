import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/bibliotecas/utilitarios";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold ring-offset-background transition-all duration-550 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[#D42637] text-white hover:bg-[#B91C1C] hover:shadow-button active:scale-95 transition-all",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border-2 border-red-200 bg-transparent text-[#D42637] hover:bg-[#D42637] hover:border-[#D42637] hover:text-white transition-all",
        secondary: "bg-red-50 text-[#4A2E2E] hover:bg-red-100 hover:text-[#D42637] transition-all",
        ghost: "hover:bg-red-50 hover:text-[#D42637] text-[#4A2E2E] transition-all",
        link: "text-[#D42637] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2 rounded-2xl",
        sm: "h-9 px-4 rounded-2xl",
        lg: "h-12 px-8 rounded-2xl text-base",
        icon: "h-10 w-10 rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
