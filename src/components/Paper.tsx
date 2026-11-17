import type { ReactNode } from 'react'

// Общие элементы в стиле приложения (Figma «КОТТ · Android v2»): логотип-кот, корпус телефона, надзаголовок.

const CAT =
  'M48.289 16.733l-.277.07-1.32 1.319-.139-.209-.208-1.319-.277-.694-.348-.07-1.458 1.459-.486.763-.555 1.25-.903.764-.833 1.111-.833 1.944-.417 2.083-.347 1.111-.278.486-1.18 1.388-.486.972-.347 1.042-.694.486-1.458.417-1.389.555-2.708 1.528-1.805 1.458-1.389 1.458-.972 1.249-1.111 1.736-1.041 2.153-.625 1.874-.278 1.389-.069 2.222.139 1.041.555 1.805.555 1.111v.417l-.347.347-.486.139h-1.527l-2.43-.417-3.68-1.041h-1.805l-.695.208-.555.347-.278.278-.278.556-.069.624.139.486.555.695 1.389.625 1.874.277h22.01l.209-.277v-.764l-.209-.556-.416-.486-.903-.416-2.152-.07.972-.972.694-1.111.486-1.249.209-.903.069-1.597-.139-.764-.278-.833-.555-.972h.208l.833.764.556.764.347.763.347-.902.486-1.944.486-1.042.139-.069.208 2.638 1.458 4.999.625 2.639.209 1.458.208.486.278.278.347.138h4.513l.139-.138.069-.695-.278-.764-.624-.624-.556-.209h-.694l-.208-.139-.209-1.388.139-3.472.486-4.374 1.111-2.569.347-1.319 1.25-2.43.625-2.292.069-1.666-.139-1.111-.486-1.666-.902-1.944v-1.042l.416-.555.348-.139h1.805l.347-.139.278-.278.486-.972.139-.694.208-.347v-.625l-1.458-1.111-.347-.833-.417-.486-1.041-.764-1.181-.625.278-1.875-.07-.208z'

export function Logo({ className = 'size-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" aria-hidden className={className}>
      <rect width="72" height="72" rx="16" fill="currentColor" />
      <path d={CAT} fill="var(--color-paper)" />
    </svg>
  )
}

export function PhoneFrame({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <div className={`relative rounded-[2.6rem] bg-ink p-[6px] shadow-[0_30px_60px_-28px_rgba(18,18,18,0.55)] ${className}`}>
      <img
        src={src}
        alt={alt}
        width={600}
        height={1335}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        className="block h-auto w-full rounded-[2.25rem] bg-white"
      />
    </div>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-[13px] font-semibold tracking-[0.16em] text-ink-soft uppercase ${className}`}>{children}</p>
}
