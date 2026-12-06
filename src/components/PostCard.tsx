import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { formatDate, type Post } from "@/lib/blog";

export function PostCard({ post, locale }: { post: Post; locale: string }) {
  return (
    <Link href={`/news/${post.categoryId}/${post.slug}`} className="group flex flex-col">
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-muted">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <span className="mt-5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {post.categoryTitle}
      </span>

      <h3 className="mt-2 text-balance font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">
        {post.title}
      </h3>

      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{post.description}</p>

      <time dateTime={post.date} className="mt-4 text-xs text-muted-foreground">
        {formatDate(post.date, locale)}
      </time>
    </Link>
  );
}

export function PostGrid({ posts, locale }: { posts: Post[]; locale: string }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {posts.map((post) => (
        <PostCard key={`${post.categoryId}/${post.slug}`} post={post} locale={locale} />
      ))}
    </div>
  );
}