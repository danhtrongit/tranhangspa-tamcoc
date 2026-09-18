import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-gold-600 text-white shadow hover:bg-gold-700",
        secondary:
          "border-transparent bg-gold-100 text-gold-800 hover:bg-gold-200",
        signature:
          "border border-gold-300 bg-gold-50 text-gold-700 shadow-sm font-serif italic text-xs tracking-normal",
        outline: "border border-line text-ink",
        bestseller:
          "border-transparent bg-amber-700 text-white shadow-sm font-medium",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
