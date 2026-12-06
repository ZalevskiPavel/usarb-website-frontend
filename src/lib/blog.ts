import { getTranslations } from "next-intl/server";

export type ContentBlock =
  | string
  | { type: "p" | "h2" | "h3" | "quote"; text: string }
  | { type: "list"; items: string[] };

export type PostData = {
  slug?: string;
  title: string;
  description: string;
  date: string; // ISO yyyy-mm-dd
  readTime: string;
  author: string;
  image: string;
  content: ContentBlock[];
};

export type CategoryData = {
  id: string;
  title: string;
  description: string;
  posts: PostData[];
};

export type Post = Omit<PostData, "slug"> & {
  slug: string;
  categoryId: string;
  categoryTitle: string;
};

const byDateDesc = (a: Post, b: Post) =>
  new Date(b.date).getTime() - new Date(a.date).getTime();

// Reads the "News" namespace of messages/<locale>.json
export async function getBlog(locale: string) {
  const t = await getTranslations({ locale, namespace: "News" });
  const categories = t.raw("categories") as CategoryData[];

  const posts: Post[] = categories
    .flatMap((c) =>
      c.posts.map((p, i) => ({
        ...p,
        slug: p.slug ?? String(i + 1), // fallback if no slug in the JSON
        categoryId: c.id,
        categoryTitle: c.title,
      }))
    )
    .sort(byDateDesc);

  return {
    title: t("title"),
    subtitle: t("subtitle"),
    categories,
    posts,
  };
}

export function formatDate(date: string, locale: string) {
  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}