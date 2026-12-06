import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { BlogHeader } from "@/components/BlogHeader";
import { PostGrid } from "@/components/PostCard";
import { getBlog } from "@/lib/blog";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";

type Props = { params: Promise<{ locale: string; category: string }> };

// Builds every category in every language
export async function generateStaticParams() {
  const result: { locale: string; category: string }[] = [];
  for (const locale of routing.locales) {
    const { categories } = await getBlog(locale);
    for (const c of categories) result.push({ locale, category: c.id });
  }
  return result;
}

export async function generateMetadata({ params }: Props) {
  const { locale, category } = await params;
  const { categories } = await getBlog(locale);
  const cat = categories.find((c) => c.id === category);
  return cat ? { title: cat.title, description: cat.description } : {};
}

export default async function CategoryPage({ params }: Props) {
  const { locale, category } = await params;
  const { categories, posts } = await getBlog(locale);

  const cat = categories.find((c) => c.id === category);
  if (!cat) notFound();

  return (
    <Container className="mx-auto max-w-7xl px-6 py-16">
      <Breadcrumbs />
      <BlogHeader title={cat.title} description={cat.description} categories={categories} />
      <PostGrid posts={posts.filter((p) => p.categoryId === cat.id)} locale={locale} />
    </Container>
  );
}