import type { ReactNode } from 'react'

export function Logo({ className = 'size-10' }: { className?: string }) {
  return <img src={`${import.meta.env.BASE_URL}kott.png`} alt="" width={40} height={40} className={className} />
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
