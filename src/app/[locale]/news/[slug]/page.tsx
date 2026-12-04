import { docs } from "@/.source/server";
import { DocsBody } from "fumadocs-ui/page";
import { loader } from "fumadocs-core/source";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

import { BlogTableOfContents } from "@/components/BlogTableOfContents";
import { MobileTableOfContents } from "@/components/MobileTableOfContents";
import { AuthorCard } from "@/components/AuthorCard";
import { ReadMoreSection } from "@/components/ReadMoreSection";
import { PromoContent } from "@/components/PromoContent";
import { getAuthor, isValidAuthor } from "@/lib/authors";
import { HashScrollHandler } from "@/components/HashScrollHandler";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Breadcrumbs from "@/components/Breadcrumbs";
import Container from "@/components/Container";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type Author = {
  name: string;
  role: string;
  avatar: string;
};

type Post = {
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  cover: string;
  author: Author;
};

const post: Post = {
  category: "Development",
  date: "December 4, 2026",
  readTime: "6 min read",
  title: "What I learned rebuilding my site from scratch",
  excerpt:
    "A short summary of the post goes here. One or two sentences that tell the reader why it's worth their time.",
  cover:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80",
  author: {
    name: "Alex Morgan",
    role: "Frontend Engineer",
    avatar: "https://i.pravatar.cc/80?img=12",
  },
};

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

const blogSource = loader({
  baseUrl: "/news",
  source: docs.toFumadocsSource(),
});

const formatDate = (date: Date): string => {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export default async function NewsPost({ params }: PageProps) {
  const { slug } = await params;

  if (!slug || slug.length === 0) {
    notFound();
  }

  const page = blogSource.getPage([slug]);

  if (!page) {
    notFound();
  }

  const MDX = page.data.body;
  const date = new Date(page.data.date);
  const formattedDate = formatDate(date);

  return (
    <Container className="bg-background">
      <Breadcrumbs />
      <div className="relative h-[320px] w-full overflow-hidden sm:h-[420px] md:h-[520px]">
        <img
          src={post.cover}
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* Header card overlapping the hero */}
      <div className="container mx-auto max-w-3xl px-4">
        <Card className="relative -mt-24 rounded-2xl shadow-lg sm:-mt-32">
          <CardContent className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Badge variant="secondary" className="rounded-full font-medium">
                {post.category}
              </Badge>
              <time>{post.date}</time>
              <span aria-hidden>·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight tracking-tight text-green-800 sm:text-5xl">
              {post.title}
            </h1>

            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              {post.excerpt}
            </p>

            <div className="mt-8 flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={post.author.avatar} alt={post.author.name} />
                <AvatarFallback>{initials(post.author.name)}</AvatarFallback>
              </Avatar>
              <div className="leading-tight">
                <p className="text-sm font-medium">{post.author.name}</p>
                <p className="text-sm text-muted-foreground">
                  {post.author.role}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Article body */}
        <div className="mx-auto mt-12 max-w-none space-y-6 pb-24 text-base leading-7">
          <p className="text-xl font-medium">Open with a strong first paragraph…</p>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">First section heading</h2>
          <p>Body text goes here…</p>
          <blockquote className="border-l-4 pl-4 italic text-muted-foreground">A pull quote…</blockquote>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Second section heading</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Lists are styled automatically</li>
            <li>So are links, code, and images</li>
          </ul>
          <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
            <code>{`npx shadcn@latest add card badge avatar`}</code>
          </pre>
        </div>

        <Separator className="mb-24" />
      </div>
      {/* <HashScrollHandler />
      <div className="absolute top-0 left-0 z-0 w-full h-[200px] [mask-image:linear-gradient(to_top,transparent_25%,black_95%)]"></div>
      <div className="space-y-4 border-b border-border relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col gap-6 p-6">
          <div className="flex flex-wrap items-center gap-3 gap-y-5 text-sm text-muted-foreground">
            <Button variant="outline" className="h-6 w-6" render={<Link href="/"/>} nativeButton={false}>
              <ArrowLeft className="w-4 h-4" />
              <span className="sr-only">Back to all articles</span>
            </Button>
            {page.data.tags && page.data.tags.length > 0 && (
              <div className="flex flex-wrap gap-3 text-muted-foreground">
                {page.data.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="h-6 w-fit px-3 text-sm font-medium bg-muted text-muted-foreground rounded-md border flex items-center justify-center"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <time className="font-medium text-muted-foreground">
              {formattedDate}
            </time>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tighter text-balance">
            {page.data.title}
          </h1>

          {page.data.description && (
            <p className="text-muted-foreground max-w-4xl md:text-lg md:text-balance">
              {page.data.description}
            </p>
          )}
        </div>
      </div>
      <div className="flex divide-x divide-border relative max-w-7xl mx-auto px-4 md:px-0 z-10">
        <div className="absolute max-w-7xl mx-auto left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] lg:w-full h-full border-x border-border p-0 pointer-events-none" />
        <main className="w-full p-0 overflow-hidden">
          {page.data.thumbnail && (
            <div className="relative w-full h-[500px] overflow-hidden object-cover border border-transparent">
              <Image
                src={page.data.thumbnail}
                alt={page.data.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
          <div className="p-6 lg:p-10">
            <div className="prose dark:prose-invert max-w-none prose-headings:scroll-mt-8 prose-headings:font-semibold prose-a:no-underline prose-headings:tracking-tight prose-headings:text-balance prose-p:tracking-tight prose-p:text-balance prose-lg">
              <DocsBody>
                <MDX 
                  components={{
                    ...defaultMdxComponents,
                    Accordion,
                    AccordionItem,
                    AccordionTrigger,
                    AccordionContent
                  }}/>
              </DocsBody>
            </div>
          </div>
          <div className="mt-10">
            <ReadMoreSection
              currentSlug={[slug]}
              currentTags={page.data.tags}
            />
          </div>
        </main>

        <aside className="hidden lg:block w-[350px] flex-shrink-0 p-6 lg:p-10 bg-muted/60 dark:bg-muted/20">
          <div className="sticky top-20 space-y-8">
            {page.data.author && isValidAuthor(page.data.author) && (
              <AuthorCard author={getAuthor(page.data.author)} />
            )}
            <div className="border border-border rounded-lg p-6 bg-card">
              <BlogTableOfContents />
            </div>
            <PromoContent variant="desktop" />
          </div>
        </aside>
      </div>

      <MobileTableOfContents /> */}
    </Container>
  );
}
