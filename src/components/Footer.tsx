import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import Logo from './Logo'
import { useI18n } from '../i18n'
import { getTool } from '../lib/tools'

const SOCIALS: { name: string; href: string; icon: ReactNode }[] = [
  {
    name: 'Pinterest',
    href: 'https://www.pinterest.com/doctrimpdf/',
    icon: (
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-3.64 19.31c-.09-.79-.17-2 .04-2.87.19-.8 1.22-5.19 1.22-5.19s-.31-.62-.31-1.55c0-1.45.84-2.53 1.88-2.53.89 0 1.32.67 1.32 1.47 0 .9-.57 2.24-.87 3.48-.25 1.04.52 1.89 1.55 1.89 1.86 0 3.29-1.96 3.29-4.79 0-2.5-1.8-4.25-4.37-4.25-2.98 0-4.73 2.23-4.73 4.54 0 .9.35 1.86.78 2.39.09.1.1.19.07.3-.08.32-.25.99-.28 1.13-.05.19-.16.23-.36.14-1.34-.62-2.18-2.59-2.18-4.17 0-3.4 2.47-6.52 7.12-6.52 3.74 0 6.65 2.66 6.65 6.22 0 3.71-2.34 6.7-5.59 6.7-1.09 0-2.12-.57-2.47-1.24l-.67 2.56c-.24.94-.9 2.11-1.34 2.83A10 10 0 1 0 12 2z"
      />
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/doctrimpdf/',
    icon: (
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm5.4-3.9a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z"
      />
    ),
  },
]

export default function Footer() {
  const { t, isAr, toolName, href } = useI18n()

  const cols: { title: string; links: { label: string; to: string }[] }[] = [
    {
      title: t('footer.popular', 'Popular Tools'),
      links: ['compress-pdf', 'merge-pdf', 'split-pdf', 'sign-pdf'].map((slug) => {
        const tool = getTool(slug)!
        return { label: toolName(tool), to: `/${slug}` }
      }),
    },
    {
      title: t('footer.company', 'Company'),
      links: isAr
        ? [
            { label: t('footer.about', 'About'), to: '/about' },
            { label: t('nav.blog', 'المدونة'), to: '/blog' },
            { label: t('footer.help', 'Help'), to: '/help' },
            { label: t('footer.contact', 'تواصل معنا'), to: '/contact' },
            { label: t('footer.privacy', 'Privacy'), to: '/privacy' },
            { label: t('footer.terms', 'Terms'), to: '/terms' },
          ]
        : [
            { label: t('footer.about', 'About'), to: '/about' },
            { label: 'Blog & Guides', to: '/blog' },
            { label: t('footer.help', 'Help Center'), to: '/help' },
            { label: t('footer.contact', 'Contact'), to: '/contact' },
            { label: t('footer.privacy', 'Privacy Policy'), to: '/privacy' },
            { label: t('footer.terms', 'Terms of Service'), to: '/terms' },
          ],
    },
    {
      title: t('footer.product', 'Product'),
      links: [
        { label: t('nav.allTools', 'All PDF Tools'), to: '/pdf-tools' },
        { label: isAr ? 'مجاني بدون تسجيل' : 'Free — No Sign-Up', to: isAr ? '/' : '/#free' },
      ],
    },
  ]

  return (
    <footer className="border-t border-line bg-white">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-3 text-[15px] text-ink-soft">{t('footer.tagline', 'We make PDF easy.')}</p>
            <p className="mt-2 text-[13px] text-ink-muted">{t('footer.note', 'Free forever. No account, no subscription.')}</p>
            <div className="mt-5 flex items-center gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={`${s.name} — DocTrim`}
                  title={s.name}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-soft transition-colors hover:border-brand hover:bg-[#F1F5FF] hover:text-brand"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <p className="mb-3 text-[15px] font-bold text-ink">{col.title}</p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={href(l.to)} className="text-[14px] text-ink-soft hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <a
            href="mailto:Support@doctrim.com"
            className="flex items-center gap-2 text-[13px] font-semibold text-ink-soft hover:text-brand"
          >
            <Mail size={16} /> Support@doctrim.com
          </a>
          <p className="text-[13px] text-ink-muted">
            © {new Date().getFullYear()} DocTrim. {t('footer.rights', 'All rights reserved.')}
          </p>
          <span
            title="Coming soon"
            className="btn cursor-not-allowed select-none bg-ink/10 px-4 py-2 text-[14px] text-ink-muted"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M0 2.3 6.5 1.4v6.1H0V2.3zm7.5-1L16 0v7.5H7.5V1.3zM0 8.5h6.5v6.1L0 13.7V8.5zm7.5 0H16V16l-8.5-1.2V8.5z" />
            </svg>
            {isAr ? 'تطبيق ويندوز — قريباً' : 'Windows app — coming soon'}
          </span>
        </div>
      </div>
    </footer>
  )
}
