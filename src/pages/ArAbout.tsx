import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, ShieldCheck, Sparkles, Wallet, Zap } from 'lucide-react'
import { useI18n } from '../i18n'
import { usePageMeta } from '../lib/usePageMeta'
import { useCanonical } from '../lib/seo'
import { TOOLS } from '../lib/tools'

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    color: '#00D267',
    title: 'الخصوصية أولًا',
    body: 'معظم أدوات DocTrim تعمل بالكامل داخل متصفحك عبر pdf-lib وpdf.js: ملفك يُقرأ من جهازك ويُكتب إليه، ولا يمرّ على أي سيرفر. أما أدوات التحويل والتعرّف الضوئي والحماية فتعمل على سيرفرنا الخاص، ويُحذف الملف لحظة انتهاء المهمة.',
  },
  {
    icon: Zap,
    color: '#8B48FE',
    title: 'بلا حساب، أبدًا',
    body: 'لا تسجيل، لا بريد إلكتروني، ولا «تجربة مجانية» تنتهي بعد أسبوع. افتح الأداة، أفلِت ملفك، نزّل الناتج — هذا هو المسار كله، بلا خطوة رابعة.',
  },
  {
    icon: Wallet,
    color: '#FF8E00',
    title: 'مجاني، وإعلانات خفيفة',
    body: 'DocTrim مجاني ويبقى مجانيًا. إعلانات خفيفة تغطّي كلفة تشغيل الموقع، فلا نضطر لوضع مهمة PDF أساسية خلف جدار دفع.',
  },
  {
    icon: Sparkles,
    color: '#0055FF',
    title: 'بسيط بالتصميم',
    body: 'صفحة واحدة لكل مهمة، وخيارات افتراضية معقولة، وبلا إعدادات لا تحتاجها. إذا احتجت أكثر من ثوانٍ لتفهم أداة، فنحن لم ننتهِ منها بعد.',
  },
]

const STEPS = [
  { n: '٠١', title: 'اختر الأداة', body: 'ضغط، دمج، تحويل، توقيع — كل مهمة لها صفحتها الخاصة، وفيها فقط الخيارات التي تهم.' },
  { n: '٠٢', title: 'أضف ملفك', body: 'أفلِته أو تصفّح جهازك. في أدوات المتصفح يعالَج الملف على جهازك ولا يُرفع إلى أي جهة.' },
  { n: '٠٣', title: 'نزّل الناتج', body: 'اعرض النتيجة ثم احفظها. بلا علامة مائية، وبلا طابور انتظار، وبلا «ترقية للتنزيل».' },
]

export default function ArAbout() {
  const { href } = useI18n()
  usePageMeta(
    'من نحن — DocTrim',
    'DocTrim مشروع صغير مستقل يبني أدوات PDF مجانية تحترم الخصوصية، ومعظمها يعمل داخل المتصفح — بدون حساب وبدون تثبيت وبدون اشتراك.'
  )
  useCanonical('/ar/about')

  const onDevice = TOOLS.filter((t) => !t.server && t.slug !== 'edit-pdf').length

  return (
    <div className="bg-white" dir="rtl">
      {/* Hero */}
      <section className="border-b border-line bg-surface">
        <div className="container-x py-16 lg:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[13px] font-bold tracking-wide text-brand">
                من نحن
              </span>
              <h1 className="h-display mt-5 text-5xl leading-[1.15] lg:text-6xl">
                نجعل PDF <span className="text-brand">سهلًا.</span>
              </h1>
              <p className="mt-5 max-w-[620px] text-lg leading-relaxed text-ink-soft">
                DocTrim مشروع صغير مستقل له مهمة واحدة: أن يجد كل شخص أدوات PDF سريعة وصادقة تعمل
                داخل المتصفح مباشرة — بلا حساب، وبلا تثبيت، وبلا جدار دفع يفصلك عن مستندك.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to={href('/pdf-tools')} className="btn-primary btn-lg">
                  تصفّح الأدوات <ArrowLeft size={18} className="rtl:rotate-180" />
                </Link>
                <a href="mailto:Support@doctrim.com" className="btn-ghost btn-lg">
                  <Mail size={18} /> تواصل معنا
                </a>
              </div>
            </div>

            {/* Visual: a document processed on-device */}
            <div className="relative mx-auto hidden w-full max-w-[420px] lg:block" aria-hidden="true">
              <div className="absolute -inset-6 rounded-[28px] bg-brand/5" />
              <div className="relative rotate-[1.5deg] rounded-2xl border border-line bg-white p-5 shadow-lift" dir="ltr">
                <div className="flex items-center gap-2 border-b border-line pb-3">
                  <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
                  <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
                  <span className="h-2 w-2 rounded-full bg-[#28C840]" />
                  <span className="ml-2 truncate text-[12px] font-semibold text-ink-muted">contract-final.pdf</span>
                  <span className="ml-auto rounded-full bg-[#00D267]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#009B4D]">
                    Done
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="h-2.5 w-2/3 rounded-full bg-ink/70" />
                  <div className="h-2 w-full rounded-full bg-line" />
                  <div className="h-2 w-11/12 rounded-full bg-line" />
                  <div className="h-2 w-4/5 rounded-full bg-line" />
                  <div className="mt-5 h-2.5 w-1/2 rounded-full bg-ink/70" />
                  <div className="h-2 w-full rounded-full bg-line" />
                  <div className="h-2 w-10/12 rounded-full bg-line" />
                  <div className="mt-5 flex items-end justify-between">
                    <div className="space-y-2">
                      <div className="h-2 w-24 rounded-full bg-line" />
                      <div className="h-2 w-16 rounded-full bg-line" />
                    </div>
                    <div className="h-8 w-20 rounded bg-brand/10" />
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 shadow-lift">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#00D267]/10 text-[#009B4D]">
                  <ShieldCheck size={14} />
                </span>
                <span className="text-[13px] font-bold text-ink">المعالجة على جهازك</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-14 grid max-w-[860px] grid-cols-2 gap-y-8 border-t border-line pt-8 sm:grid-cols-4">
            {[
              { value: `${TOOLS.length}`, label: 'أداة PDF' },
              { value: '0', label: 'حسابات مطلوبة' },
              { value: `${onDevice}`, label: 'أداة تعمل على جهازك*' },
              { value: '$0', label: 'لاستخدام كل شي' },
            ].map((s, i) => (
              <div key={s.label} className={i > 0 ? 'sm:border-l sm:border-line sm:pl-7' : ''}>
                <p className="text-3xl font-black tracking-tight text-ink lg:text-4xl">{s.value}</p>
                <p className="mt-1 text-[13px] font-semibold tracking-wide text-ink-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-ink-muted">
            *الأدوات العشر الباقية تحتاج سيرفرنا، وتُحذف من الملف لحظة انتهاء المعالجة. محرر PDF يُبقي
            تعديلات السطح داخل المتصفح، أما إعادة كتابة النص الموجود فتستخدم السيرفر للحظة قصيرة.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="container-x py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <h2 className="h-display text-3xl leading-tight lg:text-4xl">لماذا وُجد DocTrim</h2>
          <div className="space-y-5 text-[17px] leading-relaxed text-ink-soft">
            <p>
              المفروض أن PDF هو الصيغة التي «تعمل من أول مرة». في الواقع، حذف صفحة بيضاء واحدة يعني
              عادةً رفع عقد خاص إلى موقع لم تسمع به، وإنشاء حساب، ثم مواجهة نافذة اشتراك قبل أن تتمكن
              من حفظ ملفك أنت.
            </p>
            <p>
              معظم هذه المهام لا تحتاج سيرفرًا أصلًا. المتصفحات الحديثة تقدر تعدّل ملف PDF محليًا،
              داخل الذاكرة، في أقل من ثانية. فبُني DocTrim بالعكس: الأداة تعمل حيث يوجد ملفك. لا شيء
              يُرفع، ولا شيء يُخزّن، ولا شيء يتسرّب.
            </p>
            <p>
              والنتيجة متعمّدة البساطة: صفحة واحدة واضحة لكل مهمة، وخيارات حقيقية بدل محاولات البيع،
              وبلا علامة مائية على الملف الذي أصلحته للتو. نفضّل عشر أدوات تحسّ أنها فورية على مئة
              أداة تحسّ أنها مسار بيع.
            </p>
            <p>
              الموقع متاح بالعربية والإنجليزية. النسخة العربية ليست ترجمة آلية: كل صفحة مكتوبة
              بالعربية، ولكل أداة عنوان ووصف عربي، ولكل مقال نسخة عربية بنفس العمق لا بملخّص مختصر.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-line bg-surface">
        <div className="container-x py-16 lg:py-20">
          <div className="max-w-[640px]">
            <h2 className="h-display text-3xl lg:text-4xl">على ماذا نبني</h2>
            <p className="mt-3 text-lg text-ink-soft">أربع قواعد تحدّد كيف تُبنى كل ميزة في هذا الموقع.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="card p-7">
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${p.color}14`, color: p.color }}
                >
                  <p.icon size={22} />
                </span>
                <h3 className="mt-4 text-xl font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container-x py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="h-display text-3xl leading-tight lg:text-4xl">كيف تعمل</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">
              ثلاث خطوات، في كل أداة، في كل مرة. بلا حاجة لشرح.
            </p>
          </div>
          <ol className="space-y-6">
            {STEPS.map((s) => (
              <li key={s.n} className="flex gap-5 border-b border-line pb-6 last:border-0 last:pb-0">
                <span className="text-[15px] font-black tracking-tight text-brand">{s.n}</span>
                <div>
                  <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-line bg-surface">
        <div className="container-x flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-ink">سؤال، أو خلل، أو أداة تتمنى وجودها؟</h2>
            <p className="mt-1 text-[15px] text-ink-soft">
              راسلنا على{' '}
              <a href="mailto:Support@doctrim.com" className="font-semibold text-brand hover:underline">
                Support@doctrim.com
              </a>{' '}
              — أو اقرأ{' '}
              <Link to={href('/help')} className="font-semibold text-brand hover:underline">
                مركز المساعدة
              </Link>
              .
            </p>
          </div>
          <a href="mailto:Support@doctrim.com" className="btn-primary btn-md shrink-0">
            <Mail size={16} /> راسل الدعم
          </a>
        </div>
      </section>
    </div>
  )
}
