import { Mail, Clock, Bug, ShieldCheck, Megaphone } from 'lucide-react'
import { usePageMeta } from '../lib/usePageMeta'
import { useI18n } from '../i18n'

const EMAIL = 'Support@doctrim.com'

const EN = {
  title: 'Contact DocTrim',
  description:
    'How to reach the people who build DocTrim: support email, what to include in a report, response times, and where to send privacy or advertising questions.',
  eyebrow: 'Contact',
  h1a: 'Talk to the people',
  h1b: 'who build it.',
  lead: 'DocTrim is run by a small team, not a ticket queue. One email address reaches the person who can actually fix the problem — no forms, no account, no “submit and wait for an automated reply”.',
  cards: [
    {
      icon: Mail,
      color: '#0055FF',
      title: 'Support and bug reports',
      body: `Write to ${EMAIL}. Include the tool you used, the browser and version, and what you expected to happen instead. If a file failed, tell us its size and whether it was a scan or digital text — that alone explains most failures.`,
    },
    {
      icon: Clock,
      color: '#8B48FE',
      title: 'When you will hear back',
      body: 'Most messages are answered within two working days. Bug reports that come with a file we can reproduce jump the queue; feature requests are read but not always answered individually.',
    },
    {
      icon: ShieldCheck,
      color: '#00D267',
      title: 'Privacy and data requests',
      body: 'Because DocTrim has no accounts and most tools never upload anything, there is usually nothing stored about you to access or delete. If a server-side tool was involved, say which one and when, and we will check what the job left behind.',
    },
    {
      icon: Megaphone,
      color: '#FF8E00',
      title: 'Advertising, press and partnerships',
      body: 'Use the same address with “Advertising” or “Press” in the subject. DocTrim is free and ad-supported, so we do say no to ads that mislead readers or pretend to be download buttons.',
    },
  ],
  faqTitle: 'Before you write',
  faq: [
    {
      q: 'My file will not open or convert. What do you need?',
      a: 'The file itself if you can share it, or its page count, size and whether the text is selectable. “It did not work” with a screenshot of the error is enough to start.',
    },
    {
      q: 'Can you recover a file I lost?',
      a: 'No. Browser tools process the file on your device and keep no copy; server tools delete the job output when it finishes. Nothing is archived that we could send back.',
    },
    {
      q: 'I saw a wrong claim on a page. Will you fix it?',
      a: 'Yes — accuracy matters more than looking good here. Point at the sentence and, if you can, the source that contradicts it.',
    },
    {
      q: 'Do you take requests for new tools?',
      a: 'We read every one. Tools that solve a task people repeat weekly get built first; one-off conversions usually have a better home elsewhere.',
    },
  ],
}

const AR = {
  title: 'تواصل مع DocTrim',
  description:
    'كيف تصل إلى من يبني DocTrim: بريد الدعم، وما يجب أن يتضمنه تقرير الخطأ، ومدة الرد، وأين ترسل أسئلة الخصوصية أو الإعلانات.',
  eyebrow: 'تواصل',
  h1a: 'كلّم من يبني',
  h1b: 'الأدوات فعلاً.',
  lead: 'DocTrim يديره فريق صغير لا طابور تذاكر. عنوان بريد واحد يصل إلى الشخص القادر على إصلاح المشكلة — بلا استمارات ولا حساب ولا «أرسل وانتظر ردًّا آليًا».',
  cards: [
    {
      icon: Mail,
      color: '#0055FF',
      title: 'الدعم وتقارير الأخطاء',
      body: `راسلنا على ${EMAIL}. اذكر الأداة التي استخدمتها، والمتصفح وإصداره، وما كنت تتوقع أن يحدث. إن فشل ملف فأخبرنا بحجمه وهل كان مسحًا ضوئيًا أم نصًا رقميًا — هذا وحده يفسّر معظم الإخفاقات.`,
    },
    {
      icon: Clock,
      color: '#8B48FE',
      title: 'متى يصلك الرد',
      body: 'تُجاب معظم الرسائل خلال يومَي عمل. تقارير الأخطاء المرفقة بملف نستطيع إعادة إنتاج الخطأ فيه تتقدّم الصف؛ أما طلبات الميزات فتُقرأ لكن لا يُجاب عنها فرديًا دائمًا.',
    },
    {
      icon: ShieldCheck,
      color: '#00D267',
      title: 'الخصوصية وطلبات البيانات',
      body: 'لأن DocTrim بلا حسابات ومعظم أدواته لا ترفع شيئًا، فعادةً لا يوجد مخزّن عنك للوصول إليه أو حذفه. إن كانت أداة سيرفرية قد استُخدمت فاذكر أيها ومتى، وسنفحص ما تركه العمل خلفه.',
    },
    {
      icon: Megaphone,
      color: '#FF8E00',
      title: 'الإعلان والصحافة والشراكات',
      body: 'استخدم العنوان نفسه مع «إعلان» أو «صحافة» في الموضوع. DocTrim مجاني ومدعوم بالإعلان، ولهذا نرفض إعلانات تضلّل القارئ أو تتنكّر في هيئة زر تنزيل.',
    },
  ],
  faqTitle: 'قبل أن تكتب',
  faq: [
    {
      q: 'ملفي لا يفتح أو لا يتحوّل. ماذا تحتاج؟',
      a: 'الملف نفسه إن أمكن مشاركته، أو عدد صفحاته وحجمه وهل نصه قابل للتحديد. عبارة «لم يعمل» مع لقطة شاشة للخطأ تكفي للبدء.',
    },
    {
      q: 'أيمكنكم استعادة ملف فقدته؟',
      a: 'لا. أدوات المتصفح تعالج الملف على جهازك ولا تحتفظ بنسخة؛ وأدوات السيرفر تحذف ناتج العمل عند انتهائه. لا شيء مؤرشف يمكن إرساله إليك.',
    },
    {
      q: 'رأيت معلومة خاطئة في صفحة. هل تصلحونها؟',
      a: 'نعم — الدقة هنا تسبق المظهر. أشِر إلى الجملة، وإن أمكن إلى المصدر الذي يناقضها.',
    },
    {
      q: 'هل تقبلون طلبات أدوات جديدة؟',
      a: 'نقرأ كل طلب. الأدوات التي تحلّ مهمة تتكرر أسبوعيًا تُبنى أولًا؛ أما التحويلات العابرة فعادةً لها مكان أفضل في أدوات أخرى.',
    },
  ],
}

export default function Contact() {
  const { isAr } = useI18n()
  const C = isAr ? AR : EN

  usePageMeta(C.title, C.description)

  return (
    <div className="bg-white">
      <section className="border-b border-line bg-surface">
        <div className="container-x py-16 lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[13px] font-bold uppercase tracking-wide text-brand">
            {C.eyebrow}
          </span>
          <h1 className="h-display mt-5 max-w-[760px] text-4xl leading-[1.08] lg:text-6xl">
            {C.h1a} <span className="text-brand">{C.h1b}</span>
          </h1>
          <p className="mt-5 max-w-[640px] text-lg leading-relaxed text-ink-soft">{C.lead}</p>
          <a href={`mailto:${EMAIL}`} className="btn-primary btn-lg mt-8 inline-flex items-center gap-2">
            <Mail size={18} />
            {EMAIL}
          </a>
        </div>
      </section>

      <section className="container-x py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {C.cards.map((card) => (
            <div key={card.title} className="rounded-2xl border border-line p-6">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ background: `${card.color}18`, color: card.color }}
              >
                <card.icon size={18} />
              </span>
              <h2 className="h-display mt-4 text-xl">{card.title}</h2>
              <p className="mt-2 text-[15px] leading-7 text-ink-soft">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-surface py-14">
        <div className="container-x">
          <div className="mx-auto max-w-[760px]">
            <h2 className="h-display text-2xl">{C.faqTitle}</h2>
            <div className="mt-4 divide-y divide-line border-y border-line">
              {C.faq.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-ink">
                    {item.q}
                    <Bug size={15} className="shrink-0 text-ink-muted group-open:hidden" />
                  </summary>
                  <p className="mt-2 text-[15px] leading-7 text-ink-soft">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
