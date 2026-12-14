import { m } from 'motion/react'
import { ArrowDown, Download, Gift } from 'lucide-react'
import type { Release } from '../useRelease'
import { Logo, PhoneFrame } from './Paper'

const base = import.meta.env.BASE_URL

const rise = (i: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] as const, delay: 0.08 * i },
})

export function DownloadButton({ release }: { release: Release }) {
  const meta =
    release.status === 'ready'
      ? ['Версия ' + release.version, release.sizeMb ? `${release.sizeMb} МБ` : null, 'файл APK'].filter(Boolean).join(' · ')
      : release.status === 'loading'
        ? 'Загружаем данные о версии…'
        : 'Откроется страница с последней версией'

  return (
    <div>
      <a
        href={release.url}
        className="group inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-[10px] bg-ink px-7 text-lg font-semibold text-paper transition-colors hover:bg-[#2B2B2B] sm:w-auto sm:min-w-80"
      >
        <Download aria-hidden className="size-6 transition-transform group-hover:translate-y-0.5" strokeWidth={2.25} />
        Скачать для Android
      </a>
      <p className="mt-3 text-sm text-ink-soft" aria-live="polite">
        {meta}
      </p>
      {release.sha256 && (
        <p className="mt-1 text-[11px] leading-snug break-all text-ink-soft">
          SHA-256 для проверки файла: <span className="font-mono">{release.sha256}</span>
        </p>
      )}
    </div>
  )
}

export default function Hero({ release, remaining }: { release: Release; remaining: number | null }) {
  return (
    <header className="relative overflow-x-clip">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <div className="flex items-center gap-3">
          <Logo className="size-10" />
          <span className="text-xl font-extrabold tracking-tight">КОТТ</span>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-[13px] font-medium">
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          Android
        </span>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-10 pb-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-8 lg:pb-14">
        <div className="relative z-10">
          <m.p {...rise(0)} className="text-[13px] font-semibold tracking-[0.16em] text-ink-soft uppercase">
            Приложение для художников
          </m.p>
          <m.h1 {...rise(1)} className="mt-3 text-[5.5rem] leading-[0.88] font-extrabold tracking-[-0.045em] sm:text-[7rem]">
            КОТТ
          </m.h1>
          <m.p {...rise(2)} className="mt-4 text-2xl leading-snug font-semibold tracking-tight sm:text-[1.9rem]">
            Книга описи творческих товаров
          </m.p>
          <m.p {...rise(3)} className="mt-3 max-w-md text-[17px] leading-relaxed text-pretty text-ink-soft">
            Где работа, у кого, за сколько, какие документы. Весь архив в телефоне, работает без интернета.
          </m.p>
          <m.div {...rise(4)} className="mt-7">
            <DownloadButton release={release} />
          </m.div>

          <m.div {...rise(5)} className="mt-5">
            <a href="#free-title" className="flex max-w-md items-center gap-3 rounded-xl bg-surface px-4 py-3 text-sm font-semibold hover:bg-surface-2">
              <Gift aria-hidden className="size-5 shrink-0 text-accent" />
              <span className="flex-1" aria-live="polite">
                {remaining === 0 ? 'Все 100 активаций Premium выданы' : 'Premium бесплатно'}
                {remaining !== 0 && (
                  <span className="mt-0.5 block font-medium text-ink-soft">
                    {remaining === null ? 'Для первых 100 пользователей' : `Осталось активаций — ${remaining} из 100`}
                  </span>
                )}
                {remaining !== null && remaining > 0 && (
                  <span aria-hidden className="mt-2 block h-1 overflow-hidden rounded-full bg-line">
                    <span className="block h-full rounded-full bg-accent" style={{ width: `${remaining}%` }} />
                  </span>
                )}
              </span>
              <ArrowDown aria-hidden className="size-4 shrink-0" />
            </a>
          </m.div>

          <a
            href="#install"
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink"
          >
            Как установить: 3 шага
            <ArrowDown aria-hidden className="size-4" />
          </a>

          <div className="mt-8 hidden max-w-md items-center gap-5 rounded-xl border border-line p-4 pr-6 lg:flex">
            <img src={`${base}kott-qr.svg`} alt="QR-код этой страницы" width={112} height={112} className="size-24 shrink-0 rounded-xl bg-white p-1.5" />
            <div>
              <p className="text-lg font-semibold">Откройте на телефоне</p>
              <p className="mt-1 text-[15px] leading-snug text-ink-soft">
                Приложение ставится на Android. Наведите камеру телефона на код, и эта страница откроется там.
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto h-[30rem] w-full max-w-[22rem] sm:h-[36rem] sm:max-w-[26rem] lg:h-[40rem] lg:max-w-none">
          <div aria-hidden className="absolute inset-x-0 top-10 bottom-0 rounded-2xl bg-surface" />
          <m.div
            initial={{ opacity: 0, rotate: 0, x: 0 }}
            animate={{ opacity: 1, rotate: 4, x: 0 }}
            transition={{ type: 'spring', stiffness: 55, damping: 15, delay: 0.25 }}
            className="absolute top-4 right-0 w-[52%] lg:right-1"
          >
            <PhoneFrame src={`${base}w_karta.webp`} alt="Карточка работы: фото, техника, размер, цена, статус и история" />
          </m.div>
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 60, damping: 15, delay: 0.1 }}
            className="absolute top-14 left-0 w-[56%] lg:left-2"
          >
            <PhoneFrame src={`${base}w_raboty.webp`} alt="Экран «Работы»: сетка карточек с фото, номерами и статусами" eager />
          </m.div>
        </div>
      </div>
    </header>
  )
}
