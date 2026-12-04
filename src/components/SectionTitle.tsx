import { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
  description?: ReactNode;
  index?: number;
  actionHref?: string;
  actionLabel?: string;
}

const vars = { "--sec": "var(--primary-green, #1e7e3a)" } as CSSProperties;

export default function SectionTitle({
  children,
  className,
  as: Tag = "h2",
  description,
  index,
  actionHref,
  actionLabel,
}: SectionTitleProps) {
  return (
    <div
      style={vars}
      className={cn(
        " py-6 sm:py-8 px-4 ",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 size-44 rounded-full border border-[color-mix(in_srgb,var(--sec)_16%,transparent)] sm:-right-20 sm:-top-20 sm:size-64"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full border border-[color-mix(in_srgb,var(--sec)_12%,transparent)] sm:-right-10 sm:-top-10 sm:size-36"
      />

      <div className="relative flex items-center justify-between gap-4 sm:gap-8">
        <div className="flex min-w-0 gap-4 sm:gap-5">
          <span
            aria-hidden="true"
            className="w-1 shrink-0 origin-center self-stretch rounded-full bg-[var(--sec)]"
          />

          <div className="min-w-0">
            {index !== undefined && (
              <span
                aria-hidden="true"
                className="mb-1 block font-serif text-sm tracking-[0.2em] text-[color-mix(in_srgb,var(--sec)_75%,white)] sm:text-base"
              >
                {String(index).padStart(2, "0")}
              </span>
            )}

            <Tag
              className={cn(
                "font-serif font-normal leading-[1.08] tracking-tight text-balance",
                "text-3xl sm:text-5xl lg:text-6xl",
                "text-[color-mix(in_srgb,var(--sec)_70%,black)]",
              )}
            >
              {children}
            </Tag>

            {description && (
              <p className="mt-2 max-w-xl text-sm text-[color-mix(in_srgb,var(--sec)_55%,#444)] sm:mt-3 sm:text-base">
                {description}
              </p>
            )}
          </div>
        </div>

        {actionHref && (
          <Link
            href={actionHref}
            aria-label={actionLabel}
            title={actionLabel}
            className={cn(
              "group/btn flex shrink-0 items-center justify-center rounded-full",
              "size-12 sm:size-16 lg:size-[4.5rem]",
              "bg-[var(--sec)] text-white",
              "transition-transform duration-300 ease-out hover:scale-105 active:scale-95",
              "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--sec)]",
            )}
          >
            <ArrowUpRight
              aria-hidden="true"
              className="text-white size-6 transition-transform duration-300 ease-out group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 sm:size-7"
            />
          </Link>
        )}
      </div>
    </div>
  );
}