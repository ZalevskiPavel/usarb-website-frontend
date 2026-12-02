// @ts-nocheck
import * as __fd_glob_2 from "../src/blog/content/international.mdx?collection=docs"
import * as __fd_glob_1 from "../src/blog/content/functii_vacante.mdx?collection=docs"
import * as __fd_glob_0 from "../src/blog/content/cercetare.mdx?collection=docs"
import { server } from 'fumadocs-mdx/runtime/server';
import type * as Config from '../source.config';

const create = server<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();

export const docs = await create.docs("docs", "src/blog/content", {}, {"cercetare.mdx": __fd_glob_0, "functii_vacante.mdx": __fd_glob_1, "international.mdx": __fd_glob_2, });