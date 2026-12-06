"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowUpRight, Atom, BookOpen, Palette, Scale, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/config/header/nav-bar-config";
import { ContentHeading} from "../ContentHeading";
import { ContentParagraph } from "../ContentParagraph";
import styles from "./faculties-selector.module.css";

const ICONS: Record<string, LucideIcon> = {
  litere: BookOpen,
  reale: Atom,
  drept: Scale,
  arte: Palette,
};

const MAX_PARAGRAPHS = 4;
const vars = { "--sec": "var(--primary-green, #1e7e3a)" } as CSSProperties;

const swap = (on: boolean) => cn(styles.swap, on ? styles.on : styles.off);

export default function FacultiesSelector({ items }: { items: NavItem[] }) {
  const t = useTranslations("Faculties");
  const nav = useTranslations("NavBar");
  const [active, setActive] = useState(0);
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const last = items.length - 1;
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const description = (item: NavItem) =>
    nav.has(`${item.i18nKey}.description`) ? nav(`${item.i18nKey}.description`) : null;

  return (
    <div style={vars} className="flex flex-col gap-10 sm:gap-14">
      <div className="grid gap-4 lg:grid-cols-[17rem_1fr] lg:gap-6">
        <div
          role="tablist"
          aria-label={t("title")}
          className="grid grid-cols-1 content-start gap-2 sm:grid-cols-2 lg:grid-cols-1"
        >
          {items.map((item, i) => {
            const Icon = ICONS[item.id] ?? BookOpen;
            const on = i === active;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${i}`}
                aria-selected={on}
                aria-controls={`${uid}-panel-${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition-colors duration-300 sm:text-[0.95rem]",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec)]",
                  on
                    ? "border-[var(--sec)] bg-[var(--sec)] text-white"
                    : "border-neutral-200 bg-white text-[color-mix(in_srgb,var(--sec)_70%,black)] hover:border-[var(--sec)]",
                )}
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                    on ? "bg-white/20" : "bg-[color-mix(in_srgb,var(--sec)_10%,white)] text-[var(--sec)]",
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <span className="min-w-0 text-balance">{nav(`${item.i18nKey}.title`)}</span>
              </button>
            );
          })}
        </div>

        <div className="relative grid overflow-hidden rounded-2xl border border-[color-mix(in_srgb,var(--sec)_20%,white)] bg-[color-mix(in_srgb,var(--sec)_7%,white)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full border border-[color-mix(in_srgb,var(--sec)_15%,transparent)] sm:size-72"
          />

          {items.map((item, i) => {
            const on = i === active;
            const desc = description(item);
            return (
              <div
                key={item.id}
                role="tabpanel"
                id={`${uid}-panel-${i}`}
                aria-labelledby={`${uid}-tab-${i}`}
                aria-hidden={!on}
                inert={!on}
                className={cn(swap(on), "relative flex flex-col gap-4 p-5 sm:gap-5 sm:p-8")}
              >
                <span className="font-serif text-base lining-nums tracking-[0.2em] text-[color-mix(in_srgb,var(--sec)_60%,white)]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="max-w-md font-serif text-3xl font-normal leading-[1.1] tracking-tight text-balance text-[color-mix(in_srgb,var(--sec)_70%,black)] sm:text-4xl">
                  {nav(`${item.i18nKey}.title`)}
                </h3>

                {desc && (
                  <p className="max-w-md text-sm leading-relaxed text-[color-mix(in_srgb,var(--sec)_55%,#444)] sm:text-base">
                    {desc}
                  </p>
                )}

                {item.children && (
                  <div className="flex flex-wrap gap-2">
                    {item.children.map((c) => (
                      <Link
                        key={c.id}
                        href={c.href ?? "#"}
                        className="rounded-full border border-[var(--sec)] bg-white px-4 py-2 text-sm text-[var(--sec)]! transition-colors hover:bg-[var(--sec)] hover:text-white!"
                      >
                        {nav(`${c.i18nKey}.title`)}
                      </Link>
                    ))}
                  </div>
                )}

                <Link
                  href={item.href ?? "#"}
                  className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--sec)] px-5 py-2.5 text-sm font-medium text-white! transition-transform hover:scale-[1.03] active:scale-95"
                >
                  {t("open")}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      <section aria-live="polite" className="grid overflow-x-clip py-4">
        {items.map((item, i) => {
          const on = i === active;
          const paragraphs = Array.from(
            { length: MAX_PARAGRAPHS },
            (_, k) => `items.${item.id}.p${k + 1}`,
          ).filter((key) => t.has(key));
          return (
            <article
              key={item.id}
              aria-hidden={!on}
              inert={!on}
              className={cn(swap(on), "flex flex-col gap-6")}
            >
              <ContentHeading
                title={t(`items.${item.id}.heading`)}
                subtitle={t(`items.${item.id}.subheading`)}
              />
              <div className="flex flex-col gap-4 sm:pl-6">
                {paragraphs.map((key) => (
                  <ContentParagraph key={key}>{t(key)}</ContentParagraph>
                ))}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}