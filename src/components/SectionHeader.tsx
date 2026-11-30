import { ReactNode } from "react";

interface SectionHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  as: Tag = "h2",
  className = "",
}: SectionHeaderProps) {
  return (
    <header className={`flex flex-col gap-4 py-12 md:py-16 ${className}`}>
      <Tag className="max-w-3xl text-3xl font-semibold tracking-tight text-neutral-900 md:text-5xl">
        {title}
      </Tag>
      {subtitle && (
        <p className="max-w-2xl text-base leading-7 text-neutral-500 md:text-lg">
          {subtitle}
        </p>
      )}
    </header>
  );
}
