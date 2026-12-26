import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

/**
 * Feed items must link to the page that actually renders the post:
 * EN posts at /blog/<slug>/, translated posts at /<locale>/blog/<slug>/.
 * The India/PCPNDT post only renders in EN + HI, so its other locale
 * copies are omitted instead of linking to a 404/redirect.
 */
export async function GET(context) {
  const posts = (await getCollection('blog'))
    .filter(
      (post) =>
        !post.id.endsWith('/chinese-gender-predictor-india-pcpndt') ||
        post.id.startsWith('hi/'),
    )
    .sort((a, b) => Number(b.data.publishDate) - Number(a.data.publishDate));
  return rss({
    title: 'Chinese Baby Predictor Blog',
    description: 'Guides on the Chinese gender calendar, lunar dates, accuracy science and finding out your baby’s sex.',
    site: context.site,
    items: posts.map((post) => {
      const [maybeLocale, ...rest] = post.id.split('/');
      const link =
        rest.length > 0
          ? `/${maybeLocale}/blog/${rest.join('/')}/`
          : `/blog/${post.id}/`;
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.publishDate,
        categories: [post.data.category],
        link,
      };
    }),
    trailingSlash: true,
  });
}
