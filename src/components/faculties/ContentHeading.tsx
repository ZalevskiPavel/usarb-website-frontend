import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContentHeadingProps {
  title: ReactNode;
  subtitle?: ReactNode;
  as?: "h2" | "h3";
  className?: string;
}

export function ContentHeading({
  title,
  subtitle,
  as: Tag = "h2",
  className,
}: ContentHeadingProps) {
  return (
    <div className={cn("flex gap-4 sm:gap-5", className)}>
      <span
        aria-hidden="true"
        className="w-1 shrink-0 rounded-full bg-[var(--sec,var(--primary-green,#1e7e3a))]"
      />
      <div className="min-w-0">
        <Tag className="font-serif text-3xl font-normal leading-[1.08] tracking-tight text-balance text-[color-mix(in_srgb,var(--sec,#1e7e3a)_70%,black)] sm:text-4xl lg:text-5xl">
          {title}
        </Tag>
        {subtitle && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[color-mix(in_srgb,var(--sec,#1e7e3a)_55%,#444)] sm:mt-3 sm:text-base lg:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
