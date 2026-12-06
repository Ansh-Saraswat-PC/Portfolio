import { getCollection } from 'astro:content';

export function publishedPosts() {
  return getCollection('blog', ({ data }) => !data.draft);
}

export const postDate = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });

export function readingMinutes(body = '') {
  return Math.max(1, Math.ceil((body.match(/\S+/g)?.length ?? 0) / 200));
}
