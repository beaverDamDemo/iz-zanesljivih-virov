import MarkdownIt from 'markdown-it'
import { parse } from 'yaml'

const markdown = new MarkdownIt()
const files = import.meta.glob('./articles/*.md', { query: '?raw', import: 'default', eager: true })

export const articles = Object.entries(files).map(([path, source]) => {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) throw new Error(`Manjkajo ali niso pravilni podatki članka: ${path}`)

  const metadata = parse(match[1])
  if (
    !metadata ||
    typeof metadata.title !== 'string' ||
    typeof metadata.date !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(metadata.date) ||
    typeof metadata.description !== 'string' ||
    typeof metadata.author !== 'string'
  ) {
    throw new Error(`Neveljavni podatki članka: ${path}`)
  }

  return {
    ...metadata,
    slug: path.split('/').pop().replace(/\.md$/, ''),
    html: markdown.render(match[2]),
  }
}).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

export function formatDate(date) {
  return new Intl.DateTimeFormat('sl-SI', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}
