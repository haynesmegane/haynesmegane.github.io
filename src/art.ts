import { getCollection } from 'astro:content';

// Newest first, drafts hidden.
export async function getArt() {
  const pieces = await getCollection('art', ({ data }) => !data.draft);
  return pieces.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
