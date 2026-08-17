import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface PageContainerProps {
  children: ReactNode;
  width?: "narrow" | "default" | "wide";
  className?: string;
}

const widths = {
  narrow: "max-w-3xl",
  default: "max-w-5xl",
  wide: "max-w-none", // Changed to full stretch
} as const;

export function PageContainer({
  children,
  width = "default",
  className,
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full space-y-8 px-4 py-8 sm:px-6 lg:px-8",
        widths[width],
        className,
      )}
    >
      {children}
    </div>
  );
}
