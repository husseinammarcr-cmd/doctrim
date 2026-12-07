/**
 * Long-form copy for each tool page.
 *
 * Tool pages used to be a title, a one-line description and a button — 34–62
 * words of indexable text on 17 pages, which is exactly what AdSense calls
 * "pages with little or no original content". This file loads the per-tool copy
 * (intro, how-it-works steps, when to use it, limits, FAQ) that turns each page
 * into something a reviewer can read and a searcher can land on.
 *
 * Copy lives in JSON, one file per language batch, so the same files feed both
 * the React app (import.meta.glob) and the build scripts that emit FAQPage
 * JSON-LD (`scripts/gen-meta.mjs` reads them with fs).
 */

export interface ToolFaqItem {
  q: string
  a: string
}

export interface ToolCopyBlock {
  intro: string
  how: string[]
  good: string[]
  limits: string
  faq: ToolFaqItem[]
}

export type ToolLang = 'en' | 'ar'

const FILES = import.meta.glob('../content/tool-copy/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Record<string, ToolCopyBlock>>

const STORE: Record<ToolLang, Record<string, ToolCopyBlock>> = { en: {}, ar: {} }

for (const [path, data] of Object.entries(FILES)) {
  const name = path.split('/').pop() || ''
  const lang: ToolLang = name.startsWith('ar') ? 'ar' : 'en'
  if (!data || typeof data !== 'object') continue
  Object.assign(STORE[lang], data)
}

export function toolCopy(lang: ToolLang, slug: string | undefined): ToolCopyBlock | undefined {
  if (!slug) return undefined
  return STORE[lang][slug] ?? (lang === 'ar' ? STORE.en[slug] : undefined)
}

export function toolFaq(lang: ToolLang, slug: string | undefined): ToolFaqItem[] {
  return toolCopy(lang, slug)?.faq ?? []
}
