import { forwardRef } from "react";
import { cn } from "@/src/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center px-3 py-1 rounded-full bg-secondary text-dark font-sans text-xs font-medium tracking-wider uppercase border border-primary/30",
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = "Badge";
