import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_TAGLINE, SITE_TITLE, getPosts, href } from '../site';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: SITE_TITLE,
    description: SITE_TAGLINE,
    site: new URL(href(), context.site).href,
    customData: '<language>fr-fr</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: href(`articles/${post.id}/`),
    })),
  });
}
