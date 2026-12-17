import { getCollection } from 'astro:content';

export type Lang = 'fr' | 'en';

export const SITE_TITLE = 'Prompt Fiction';

export const TEXTS = {
  fr: {
    locale: 'fr-FR',
    tagline: 'L’IA, une fois la démo terminée',
    nav: 'Navigation principale',
    about: 'À propos',
    allPosts: 'Tous les articles',
    rss: 'Flux RSS',
    empty: 'Le premier article arrive bientôt.',
    reading: 'min de lecture',
    draft: 'Brouillon',
    toDark: 'Passer en mode sombre',
    toLight: 'Passer en mode clair',
    otherLanguage: 'English',
  },
  en: {
    locale: 'en-GB',
    tagline: 'AI, once the demo is over',
    nav: 'Main navigation',
    about: 'About',
    allPosts: 'All articles',
    rss: 'RSS feed',
    empty: 'The first article is on its way.',
    reading: 'min read',
    draft: 'Draft',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    otherLanguage: 'Français',
  },
} as const;

export const otherLang = (lang: Lang): Lang => (lang === 'fr' ? 'en' : 'fr');

export const href = (path = '', lang: Lang = 'fr') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${lang === 'en' ? 'en/' : ''}${path}`;

export const aboutHref = (lang: Lang) => href(lang === 'fr' ? 'a-propos/' : 'about/', lang);

export const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(TEXTS[lang].locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const readingTime = (text = '') => Math.max(1, Math.round(text.split(/\s+/).length / 220));

export async function getPosts(lang: Lang) {
  const posts = await getCollection(
    'blog',
    ({ data }) => data.lang === lang && (import.meta.env.DEV || !data.draft),
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPostPaths(lang: Lang) {
  const translations = new Set((await getPosts(otherLang(lang))).map((post) => post.id));
  return (await getPosts(lang)).map((post) => ({
    params: { id: post.id },
    props: {
      post,
      alternate:
        post.data.translation && translations.has(post.data.translation)
          ? href(`articles/${post.data.translation}/`, otherLang(lang))
          : undefined,
    },
  }));
}
