import { getCollection } from 'astro:content';
import type { Lang } from './index';

/**
 * Published blog posts, newest first.
 * For Turkish, each post is replaced by its translation from the `blogTr`
 * collection (same file name) when one exists; untranslated posts fall back
 * to the English original so no page goes missing.
 */
export async function getPosts(lang: Lang) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  if (lang !== 'tr') return posts;
  const translations = new Map((await getCollection('blogTr')).map((p) => [p.id, p]));
  return posts.map((p) => translations.get(p.id) ?? p);
}
