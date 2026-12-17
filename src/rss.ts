import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_TITLE, TEXTS, getPosts, href, type Lang } from './site';

export const rssFeed = (lang: Lang) => async (context: APIContext) => {
  const posts = await getPosts(lang);
  return rss({
    title: SITE_TITLE,
    description: TEXTS[lang].tagline,
    site: new URL(href('', lang), context.site).href,
    customData: `<language>${TEXTS[lang].locale.toLowerCase()}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: href(`articles/${post.id}/`, lang),
    })),
  });
};
