import type { ReactNode } from 'react'
import { ShieldCheck } from 'lucide-react'
import { Eyebrow } from './Paper'

function Dialog({ title, text, buttons, hint }: { title?: string; text: string; buttons: [string, string]; hint?: string }) {
  return (
    <figure className="rounded-2xl bg-paper p-4 text-[14px] leading-snug ring-1 ring-line">
      {title && <p className="mb-1.5 font-semibold">{title}</p>}
      <p className="text-ink-soft">{text}</p>
      <div className="mt-3 flex justify-end gap-5 text-[13px] font-semibold text-[#1A5BB5]">
        <span>{buttons[0]}</span>
        <span>{buttons[1]}</span>
      </div>
      {hint && <figcaption className="mt-3 border-t border-line pt-2.5 text-[13px] text-ink">{hint}</figcaption>}
    </figure>
  )
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="rounded-3xl bg-white p-5 ring-1 ring-line/70 sm:p-7">
      <div className="flex items-center gap-3">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-lg font-semibold text-paper">
          {n}
        </span>
        <h3 className="text-xl leading-tight font-semibold">
          <span className="sr-only">Шаг {n}. </span>
          {title}
        </h3>
      </div>
      <div className="mt-4 space-y-4 text-[16px] leading-relaxed">{children}</div>
    </li>
  )
}

export default function Install() {
  return (
    <section id="install" aria-labelledby="install-title" className="scroll-mt-4 bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <Eyebrow>Установка</Eyebrow>
        <h2 id="install-title" className="mt-3 text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl">
          Как установить
        </h2>
        <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
          Три шага, пара минут. Телефон несколько раз переспросит, это нормально.
        </p>

        <ol className="mt-10 grid gap-5 lg:grid-cols-3 lg:items-start lg:gap-6">
          <Step n={1} title="Скачайте файл">
            <p>
              Нажмите «Скачать для Android». Браузер может предупредить, что файл опасен: так он отвечает на любой файл
              приложения. Нажмите «Скачать».
            </p>
            <Dialog text="Файл может нанести вред устройству. Всё равно скачать app-release.apk?" buttons={['Отмена', 'Скачать']} />
          </Step>

          <Step n={2} title="Откройте и разрешите">
            <p>
              Откройте файл из уведомления или из папки «Загрузки». Телефон попросит разрешение: нажмите «Настройки»,
              включите «Разрешить из этого источника», вернитесь назад и нажмите «Установить».
            </p>
            <Dialog
              text="Из соображений безопасности на телефоне запрещена установка неизвестных приложений из этого источника."
              buttons={['Отмена', 'Настройки']}
            />
          </Step>

          <Step n={3} title="Если вмешается Play Защита">
            <p>
              Google Play Защита может остановить установку. Слова в окне на разных телефонах разные, выберите вариант,
              который даёт установить. Например:
            </p>
            <Dialog
              title="Заблокировано Play Защитой"
              text="Это приложение может быть опасным."
              buttons={['Подробнее', 'ОК']}
              hint="Нажмите «Подробнее», затем «Всё равно установить»."
            />
            <Dialog
              title="Отправить приложение на проверку?"
              text="Google проверит приложение на безопасность."
              buttons={['Не отправлять', 'Отправить']}
              hint="Подходит любой вариант, установка продолжится."
            />
            <p className="text-[15px] text-ink-soft">
              Ещё бывает «Установить всё равно» или «Установить без проверки». Ищите кнопку со словом «установить».
            </p>
          </Step>
        </ol>

        <aside className="mt-8 flex max-w-3xl gap-4 rounded-3xl bg-white p-5 ring-1 ring-line/70 sm:p-6">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-surface">
            <ShieldCheck aria-hidden className="size-6" strokeWidth={1.75} />
          </span>
          <div>
            <p className="text-lg font-semibold">Почему телефон переспрашивает</p>
            <p className="mt-1.5 text-[16px] leading-relaxed text-ink-soft">
              КОТТ пока нет в Google Play. Приложения не из магазина телефон проверяет строже и каждый раз уточняет,
              уверены ли вы. Это обычные вопросы при установке файла, они не значат, что с файлом что-то не так.
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}
