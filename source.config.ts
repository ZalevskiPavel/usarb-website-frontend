import {
  defineConfig,
  defineDocs,
} from "fumadocs-mdx/config";
import { z } from "zod";
import { pageSchema } from "fumadocs-core/source/schema";

export default defineConfig({
  mdxOptions: {
    providerImportSource: "@/mdx-components",
  },
});

export const docs = defineDocs({
  dir: "src/blog/content",
  docs: {
    schema: pageSchema.extend({
      date: z.string(),
      tags: z.array(z.string()).optional(),
      featured: z.boolean().optional().default(false),
      readTime: z.string().optional(),
      author: z.string().optional(),
      thumbnail: z.string().optional(),
    }),
  },
});