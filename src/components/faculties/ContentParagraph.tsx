import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ContentParagraph({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "max-w-3xl text-base leading-7 text-neutral-700 sm:text-[1.0625rem] sm:leading-8",
        className,
      )}
    >
      {children}
    </p>
  );
}