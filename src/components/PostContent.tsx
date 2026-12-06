import type { ContentBlock } from "@/lib/blog";

export function PostContent({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="mt-10 space-y-6 text-base leading-7 sm:text-lg sm:leading-8">
      {blocks.map((block, i) => {
        // A plain string is a paragraph
        if (typeof block === "string") {
          return <p key={i}>{block}</p>;
        }

        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} className="!mt-12 text-2xl font-semibold tracking-tight sm:text-3xl">
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="!mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
                {block.text}
              </h3>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-4 border-border pl-5 italic text-muted-foreground"
              >
                {block.text}
              </blockquote>
            );
          case "list":
            return (
              <ul key={i} className="list-disc space-y-2 pl-6">
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            );
          default:
            return <p key={i}>{block.text}</p>;
        }
      })}
    </div>
  );
}