import { forwardRef } from "react";
import { cn } from "@/src/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center px-6 py-3 rounded-full font-sans font-medium text-sm tracking-wide transition-all duration-300",
          {
            "bg-dark text-white hover:bg-dark/90 hover:shadow-premium-md hover:scale-[1.02]": variant === "primary",
            "bg-secondary text-dark border border-primary/20 hover:bg-primary/20 hover:shadow-premium-sm": variant === "secondary",
            "bg-transparent text-dark border border-dark hover:bg-dark hover:text-white": variant === "outline",
            "bg-transparent text-dark hover:bg-secondary": variant === "ghost",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
