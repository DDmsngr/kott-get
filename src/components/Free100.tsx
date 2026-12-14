import { Send } from 'lucide-react'
import { CONTACT_EMAIL, PROMO_BOT_URL, PROMO_MAIL_URL } from '../config'

const steps = [
  'Установите КОТТ по инструкции выше.',
  'В приложении откройте «Ещё» → «Лицензия» и нажмите «Скопировать» рядом с ID устройства.',
  'Откройте бота в Telegram и отправьте ему этот ID: Premium включится на вашем устройстве.',
]

export default function Free100({ remaining }: { remaining: number | null }) {
  if (remaining === 0) {
    return (
      <section id="free-title" className="mx-auto max-w-6xl rounded-2xl bg-ink px-6 py-12 text-center text-paper">
        <h2 className="text-3xl font-extrabold">Акция завершена</h2>
        <p className="mt-3">Все 100 бесплатных активаций Premium выданы.</p>
      </section>
    )
  }

  return (
    <section aria-labelledby="free-title" className="px-3 sm:px-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-ink text-paper">
        <div className="grid gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16 lg:px-16 lg:py-20">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.16em] text-paper/60 uppercase">{remaining === null ? 'Подарок' : 'Осталось активаций'}</p>
            <p aria-hidden className="mt-2 text-[7.5rem] leading-[0.85] font-extrabold tracking-[-0.05em] sm:text-[10rem]">
              {remaining ?? 100}
              {remaining !== null && <span className="ml-3 text-3xl tracking-tight text-paper/70">из 100</span>}
            </p>
            <h2 id="free-title" className="mt-4 text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">
              Premium бесплатно
              {remaining !== null && <span className="sr-only">. Осталось активаций — {remaining} из 100</span>}
            </h2>
          </div>

          <div>
            <p className="text-[17px] leading-relaxed text-paper/85">
              Первые 100 пользователей получают Premium бесплатно, раз и навсегда. Ни сейчас, ни потом платить не нужно. Одно устройство и один Telegram-аккаунт получают Premium один раз.
            </p>
            <ol className="mt-7 space-y-4 text-[16px] leading-relaxed">
              {steps.map((t, i) => (
                <li key={t} className="flex gap-4">
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-[15px] font-semibold text-ink">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={PROMO_BOT_URL}
                className="inline-flex min-h-14 shrink-0 items-center justify-center gap-2 rounded-2xl bg-paper px-6 text-lg font-semibold whitespace-nowrap text-ink transition-colors hover:bg-surface-2"
              >
                <Send aria-hidden className="size-5" />
                Открыть бота в Telegram
              </a>
              <p className="text-[15px] text-paper/70">
                Нет Telegram? Напишите на{' '}
                <a href={PROMO_MAIL_URL} className="font-semibold text-paper underline underline-offset-4">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
