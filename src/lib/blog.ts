import { getCollection, type CollectionEntry } from 'astro:content';
import { isLive } from './schedule';
import type { Series, Tag, Topic } from './topics';

const DATE_FORMAT = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  // Frontmatter dates are date-only; UTC keeps them from shifting a day.
  timeZone: 'UTC',
});

export function formatDate(date: Date): string {
  return DATE_FORMAT.format(date);
}

// SHOW_SCHEDULED=1 at build time shows scheduled posts too, for reviewing them before
// their date (e.g. `SHOW_SCHEDULED=1 npm run build`). Never set it on the production deploy.
const SHOW_SCHEDULED = import.meta.env.SHOW_SCHEDULED === '1';

/** Published posts, newest first. Drafts and scheduled posts never get a route. */
export async function getPublishedPosts() {
  const now = SHOW_SCHEDULED ? new Date(8.64e15) : new Date();
  const posts = await getCollection('blog', ({ data }) => isLive(data, now));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

type Post = CollectionEntry<'blog'>;

export function postsInTopic(posts: Post[], topic: Topic): Post[] {
  return posts.filter((post) => post.data.topic === topic);
}

export function postsWithTag(posts: Post[], tag: Tag): Post[] {
  return posts.filter((post) => post.data.tags.includes(tag));
}

/** The live parts of a series, in order. */
export function seriesParts(posts: Post[], series: Series): Post[] {
  return posts
    .filter((post) => post.data.series?.name === series)
    .sort((a, b) => a.data.series!.part - b.data.series!.part);
}

/** Tags in use, most-used first, then A–Z. */
export function tagCounts(posts: Post[]): { tag: Tag; count: number }[] {
  const counts = new Map<Tag, number>();
  for (const post of posts)
    for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
