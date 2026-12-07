import { ChevronDown } from 'lucide-react'
import { useI18n } from '../../i18n'
import { toolCopy } from '../../lib/toolCopy'

/**
 * Editorial block under a tool: what it does in detail, how it works, when to
 * use it, where it stops, and the questions people actually ask. Rendered as a
 * static section (no state) so it costs nothing and survives with JS disabled
 * text extraction.
 */
export default function ToolCopy({ slug }: { slug: string }) {
  const { isAr } = useI18n()
  const block = toolCopy(isAr ? 'ar' : 'en', slug)
  if (!block) return null

  const L = {
    how: isAr ? 'كيف تعمل' : 'How it works',
    good: isAr ? 'متى تحتاجها' : 'When to use it',
    limits: isAr ? 'الحدود وما يستحق الانتباه' : 'Limits and what to watch',
    faq: isAr ? 'أسئلة شائعة' : 'Common questions',
  }

  return (
    <section className="border-t border-line bg-white py-14">
      <div className="container-x">
        <div className="mx-auto max-w-[760px]">
          <p className="text-[17px] leading-8 text-ink-soft">{block.intro}</p>

          <h2 className="h-display mt-10 text-2xl">{L.how}</h2>
          <ol className="mt-4 space-y-3">
            {block.how.map((step, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-7 text-ink-soft">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-[12px] font-bold text-brand">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <h2 className="h-display mt-10 text-2xl">{L.good}</h2>
          <ul className="mt-4 space-y-2.5">
            {block.good.map((item, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-7 text-ink-soft">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/30" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="h-display mt-10 text-2xl">{L.limits}</h2>
          <p className="mt-4 text-[15px] leading-7 text-ink-soft">{block.limits}</p>

          <h2 className="h-display mt-10 text-2xl">{L.faq}</h2>
          <div className="mt-4 divide-y divide-line border-y border-line">
            {block.faq.map((item, i) => (
              <details key={i} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-ink">
                  {item.q}
                  <ChevronDown size={16} className="shrink-0 text-ink-muted transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-2 text-[15px] leading-7 text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
