// source.config.ts
import {
  defineConfig,
  defineDocs
} from "fumadocs-mdx/config";
import { z } from "zod";
import { pageSchema } from "fumadocs-core/source/schema";
var source_config_default = defineConfig({
  mdxOptions: {
    providerImportSource: "@/mdx-components"
  }
});
var docs = defineDocs({
  dir: "src/blog/content",
  docs: {
    schema: pageSchema.extend({
      date: z.string(),
      tags: z.array(z.string()).optional(),
      featured: z.boolean().optional().default(false),
      readTime: z.string().optional(),
      author: z.string().optional(),
      thumbnail: z.string().optional()
    })
  }
});
export {
  source_config_default as default,
  docs
};
