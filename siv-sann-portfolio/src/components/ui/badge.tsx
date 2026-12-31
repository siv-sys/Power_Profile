import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md px-2 py-0.5 text-[13px] whitespace-nowrap", {
  variants: {
    variant: {
      default: "border bg-white/[0.05] text-foreground/90",
      tone: "bg-[color-mix(in_oklab,var(--tone)_16%,transparent)] text-[color-mix(in_oklab,var(--tone)_70%,white)]",
      dashed: "border border-dashed border-input text-muted-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});

export function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
