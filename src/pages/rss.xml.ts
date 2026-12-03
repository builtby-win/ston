import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { getCollection } from 'astro:content'

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  )
  return rss({
    title: 'builtby.win',
    description: 'Daily findings and learnings from Winston Zhao',
    site: context.site ?? 'https://builtby.win',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/ston/blog/${post.data.date.toISOString().split('T')[0]}/${post.id}/`,
    })),
  })
}
