import SEO from '../content/tool-seo.json'

/**
 * Hand-written <title> and meta description for a tool page.
 *
 * `tools.ts` keeps an eight-word `desc` for cards and lists; this keeps the
 * longer, specific sentence a search result needs. Values are the same strings
 * scripts/gen-meta.mjs writes into the edge metadata map, so the static HTML and
 * the runtime <head> can never disagree.
 */
export type ToolSeoLang = 'en' | 'ar'

const MAP = SEO as Record<string, Record<ToolSeoLang, { title: string; description: string }>>

export function toolSeo(slug: string, lang: ToolSeoLang) {
  return MAP[slug]?.[lang]
}
