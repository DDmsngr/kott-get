import { m } from 'motion/react'
import { FileText, Images, Layers, ListChecks, LockKeyhole } from 'lucide-react'
import { Eyebrow, PhoneFrame } from './Paper'

const base = import.meta.env.BASE_URL

const items = [
  { icon: ListChecks, title: 'Реестр и статусы', text: 'У каждой работы номер, статус и история: на выставке, на руках, продана, подарена.' },
  { icon: Layers, title: 'Серии', text: 'Работы собираются в серии, сразу видно, какая куда входит.' },
  { icon: FileText, title: 'Документы за минуту', text: 'Сертификат подлинности, договор и акт из карточки работы. CV собирается из выставок.' },
  { icon: Images, title: 'Выставки и продажи', text: 'Где и когда показывали работу, кому и за сколько продали.' },
  { icon: LockKeyhole, title: 'Данные у вас', text: 'Всё хранится в телефоне. Резервная копия одним файлом и PIN на вход.' },
]

const shots = [
  { src: 'w_raboty', alt: 'Работы: сетка карточек со статусами', caption: 'Работы' },
  { src: 'w_karta', alt: 'Карточка работы: техника, размер, цена, статус', caption: 'Карточка' },
  { src: 'w_vystavka', alt: 'Карточка выставки: даты, место, работы', caption: 'Выставка' },
  { src: 'w_dokumenty', alt: 'Документы: резюме, сертификаты, договоры, акты', caption: 'Документы' },
]

export default function Features() {
  return (
    <section aria-labelledby="features-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <Eyebrow>Что внутри</Eyebrow>
      <h2 id="features-title" className="mt-3 max-w-2xl text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl">
        Вся жизнь работы в одном месте
      </h2>

      <ul className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-surface">
              <Icon aria-hidden className="size-6" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-0.5 text-[16px] leading-relaxed text-ink-soft">{text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pt-2 pb-6 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-6 sm:overflow-visible sm:px-0 lg:gap-8">
        {shots.map((s, i) => (
          <m.figure
            key={s.src}
            initial={{ y: 24 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1], delay: i * 0.08 }}
            className="w-[58vw] max-w-60 shrink-0 snap-center sm:w-auto sm:max-w-none"
          >
            <PhoneFrame src={`${base}${s.src}.webp`} alt={s.alt} />
            <figcaption className="mt-4 text-center text-base font-semibold">{s.caption}</figcaption>
          </m.figure>
        ))}
      </div>
    </section>
  )
}
