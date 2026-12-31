import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-xl text-[15px] font-medium whitespace-nowrap transition-[background,box-shadow,color,border-color] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-linear-to-r from-[#22d3ee] to-[#7ea2ff] text-primary-foreground shadow-[0_8px_30px_-8px_rgb(34_211_238/0.6)] hover:shadow-[0_10px_44px_-6px_rgb(34_211_238/0.85)]",
        outline: "border border-input bg-white/[0.04] backdrop-blur-md hover:border-ring/60 hover:bg-white/[0.09]",
        ghost: "hover:bg-white/[0.08]",
      },
      size: { default: "h-11 px-5", lg: "h-12 px-6 text-base", icon: "size-11" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
