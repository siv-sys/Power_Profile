"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const versions = [
  { label: "V1", href: "/" },
  { label: "V2", href: "/v2" },
];

/** Switches between the two designs of the site. Colours follow whichever one is showing. */
export function VersionSwitch({ className }: { className?: string }) {
  const path = usePathname();

  return (
    <div role="group" aria-label="Site design" className={cn("inline-flex shrink-0 items-center rounded-full border border-border bg-background/90 p-1", className)}>
      {versions.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-label={`Design ${label}`}
          aria-current={path === href ? "page" : undefined}
          className={cn(
            "flex h-8 min-w-10 items-center justify-center rounded-full px-2.5 text-[13px] font-semibold transition-colors",
            path === href ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground",
          )}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}

/** Phones have no room in the header, so the switch sits in the bottom corner. */
export function FloatingVersionSwitch() {
  return <VersionSwitch className="fixed bottom-5 left-4 z-40 shadow-lg shadow-black/50 max-[379px]:bottom-20 md:hidden" />;
}
