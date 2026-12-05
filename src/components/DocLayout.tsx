import { ReactNode } from "react";
import TableOfContents from "./TableOfContents";

export interface DocSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface DocLayoutProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  tocTitle: string;
  sections: DocSection[];
  className?: string;
}

export default function DocLayout({
  title,
  subtitle,
  eyebrow,
  tocTitle,
  sections,
  className = "",
}: DocLayoutProps) {
  const toc = sections.map(({ id, title }) => ({ id, title }));

  return (
    <article className={`w-full py-12 md:py-16 ${className}`}>
      <header className="flex max-w-3xl flex-col gap-4">
        {eyebrow && <p className="text-sm text-neutral-500">{eyebrow}</p>}
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-green-800 md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg leading-8 text-neutral-500 md:text-xl">
            {subtitle}
          </p>
        )}
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        <aside className="lg:sticky lg:top-[calc(var(--header-height,80px)+1.5rem)] lg:self-start">
          <div className="hidden lg:block">
            <TableOfContents items={toc} title={tocTitle} />
          </div>

          <details className="rounded-lg border border-neutral-200 p-4 lg:hidden">
            <summary className="cursor-pointer text-sm font-semibold uppercase tracking-wide text-neutral-900">
              {tocTitle}
            </summary>
            <div className="mt-4">
              <TableOfContents items={toc} title={tocTitle} />
            </div>
          </details>
        </aside>

        <div className="max-w-3xl">
          {sections.map((section) => (
            <section key={section.id} className="mb-12 last:mb-0">
              <h2
                id={section.id}
                className="scroll-mt-28 text-2xl font-semibold tracking-tight text-neutral-900"
              >
                {section.title}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-8 text-neutral-600">
                {section.content}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
