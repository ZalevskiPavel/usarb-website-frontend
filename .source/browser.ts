// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();
const browserCollections = {
  docs: create.doc("docs", {"cercetare.mdx": () => import("../src/blog/content/cercetare.mdx?collection=docs"), "functii_vacante.mdx": () => import("../src/blog/content/functii_vacante.mdx?collection=docs"), "international.mdx": () => import("../src/blog/content/international.mdx?collection=docs"), }),
};
export default browserCollections;