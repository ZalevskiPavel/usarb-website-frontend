import Image from "next/image";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { PostCard } from "@/components/PostCard";
import { formatDate, getBlog } from "@/lib/blog";
import { PostContent } from "@/components/PostContent";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";

type Props = { params: Promise<{ locale: string; category: string; slug: string }> };

export async function generateStaticParams() {
  const result: { locale: string; category: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    const { posts } = await getBlog(locale);
    for (const p of posts) result.push({ locale, category: p.categoryId, slug: p.slug });
  }
  return result;
}

export async function generateMetadata({ params }: Props) {
  const { locale, category, slug } = await params;
  const { posts } = await getBlog(locale);
  const post = posts.find((p) => p.categoryId === category && p.slug === slug);
  return post
    ? { title: post.title, description: post.description, openGraph: { images: [post.image] } }
    : {};
}

export default async function PostPage({ params }: Props) {
  const { locale, category, slug } = await params;
  const { title: blogTitle, posts } = await getBlog(locale);

  const post = posts.find((p) => p.categoryId === category && p.slug === slug);
  if (!post) notFound();

  const related = posts
    .filter((p) => p.categoryId === post.categoryId && p.slug !== post.slug)
    .slice(0, 4);

  return (
    <Container className="mx-auto max-w-7xl px-6 py-16">
      <Breadcrumbs />
      <article className="mx-auto max-w-3xl">
        <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{post.author}</span>
          <span aria-hidden>·</span>
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          <span aria-hidden>·</span>
          <span>{post.readTime}</span>
        </div>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>

        <PostContent blocks={post.content} />
      </article>

      {related.length > 0 && (
        <section className="mt-24 border-t pt-12">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">{post.categoryTitle}</h2>
            <Link href={`/news/${post.categoryId}`} className="text-sm text-muted-foreground hover:text-foreground">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}