import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { FACULTIES, isFaculty } from "@/lib/faculties";
import Container from "@/components/Container";
import DocLayout from "@/components/DocLayout";
import Breadcrumbs from "@/components/Breadcrumbs";

export const dynamicParams = false;

export function generateStaticParams() {
  return ["ro", "en"].flatMap((locale) =>
    FACULTIES.map((faculty) => ({ locale, faculty }))
  );
}

function pickByPrefix(obj: Record<string, string>, prefix: "p" | "li") {
  const re = new RegExp(`^${prefix}(\\d+)$`);
  return Object.entries(obj)
    .map(([key, value]) => ({ key, n: Number(key.match(re)?.[1]), value }))
    .filter((e) => !Number.isNaN(e.n) && e.value.trim() !== "")
    .sort((a, b) => a.n - b.n);
}

export default async function Faculty({
  params,
}: {
  params: Promise<{ locale: string; faculty: string }>;
}) {
  const { faculty } = await params;

  if (!isFaculty(faculty)) notFound();

  const t = await getTranslations(`Faculties.${faculty}`);

  const consil = t.raw("consil") as Record<string, string>;
  const paragraphs = pickByPrefix(consil, "p");
  const items = pickByPrefix(consil, "li");

  return (
    <Container>
      <Breadcrumbs />
      <DocLayout
        title={t("title")}
        subtitle={t("subheading")}
        tocTitle={t("toc")}
        sections={[
          {
            id: "about",
            title: t("about.title"),
            content: (
              <div className="whitespace-pre-line">{t("about.p1")}</div>
            ),
          },
          {
            id: "consil",
            title: t("consil.title"),
            content: (
              <div className="flex flex-col gap-4">
                {paragraphs.map((p) => (
                  <p key={p.key}>{p.value}</p>
                ))}
                {items.length > 0 && (
                  <ul className="flex flex-col gap-2">
                    {items.map((li) => (
                      <li key={li.key}>{li.value}</li>
                    ))}
                  </ul>
                )}
              </div>
            ),
          },
        ]}
      />
    </Container>
  )
}
