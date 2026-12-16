import { getCollection } from 'astro:content';

export const SITE_TITLE = 'Prompt Fiction';
export const SITE_TAGLINE = 'L’IA, une fois la démo terminée';

export const href = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const readingTime = (text = '') => Math.max(1, Math.round(text.split(/\s+/).length / 220));

export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
