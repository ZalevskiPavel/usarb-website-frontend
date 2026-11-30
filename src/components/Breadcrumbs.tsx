"use client";

import { Fragment } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronRight, Home } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "";

export default function Breadcrumbs({ className = "" }: { className?: string }) {
  const t = useTranslations("Breadcrumbs");
  const locale = useLocale();
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;

  const humanize = (s: string) =>
    decodeURIComponent(s).replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());

  const crumbs = [
    { label: t("home"), href: "/" },
    ...segments.map((segment, i) => ({
      label: t.has(segment) ? t(segment) : humanize(segment),
      href: "/" + segments.slice(0, i + 1).join("/"),
    })),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${SITE_URL}/${locale}${c.href === "/" ? "" : c.href}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={`py-6 md:py-8 ${className}`}>
      <ol className="flex flex-wrap items-center gap-2 text-base text-neutral-500 md:gap-3 md:text-lg">
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1;
          return (
            <Fragment key={crumb.href}>
              <li className="flex items-center">
                {isLast ? (
                  <span aria-current="page" className="font-medium text-neutral-900">
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    aria-label={i === 0 ? crumb.label : undefined}
                    className="flex items-center gap-2 transition-colors hover:text-neutral-900"
                  >
                    {i === 0 ? (
                      <Home size={22} aria-hidden="true" />
                    ) : (
                      crumb.label
                    )}
                  </Link>
                )}
              </li>
              {!isLast && (
                <li aria-hidden="true" className="flex items-center text-neutral-400">
                  <ChevronRight size={20} />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </nav>
  );
}
