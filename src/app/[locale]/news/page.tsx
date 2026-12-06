import { BlogHeader } from "@/components/BlogHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import Container from "@/components/Container";
import { PostGrid } from "@/components/PostCard";
import { getBlog } from "@/lib/blog";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const { title, subtitle } = await getBlog(locale);
  return { title, description: subtitle };
}

export default async function News({ params }: Props) {
  const { locale } = await params;
  const { title, subtitle, categories, posts } = await getBlog(locale);

  return (
    <Container className="mx-auto max-w-7xl px-6 py-16">
      <Breadcrumbs />
      <BlogHeader title={title} description={subtitle} categories={categories} />
      <PostGrid posts={posts} locale={locale} />
    </Container>
  );
}