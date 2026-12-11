import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { LogoMark } from './LogoMark'

/** Entrada suave via IntersectionObserver usando apenas transform e opacity. */
export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: ElementType
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

/** Cabeçalho editorial de seção com hierarquia limpa. */
export function SectionHeader({
  kicker,
  title,
  description,
  align = 'left',
  light = false,
}: {
  kicker: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}) {
  const centered = align === 'center'
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <p className={`kicker ${light ? '!text-rose' : ''}`}>{kicker}</p>
      <h2
        className={`mt-3 font-serif text-[2.15rem] font-normal leading-[1.08] tracking-[-0.015em] sm:text-5xl lg:text-[3.25rem] ${
          light ? 'text-cream' : 'text-wine-deep'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? 'text-cream/85' : 'text-cocoa'
          } ${centered ? 'mx-auto max-w-2xl' : ''}`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

export function Button({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'light'
  className?: string
}) {
  const base =
    'pressable inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine'
  const styles =
    variant === 'primary'
      ? 'btn-primary-hover bg-wine text-cream shadow-[0_12px_30px_-10px_rgba(127,47,56,0.42)]'
      : variant === 'light'
        ? 'bg-cream text-wine-deep hover:bg-champagne shadow-[0_12px_28px_-10px_rgba(0,0,0,0.28)]'
        : 'btn-ghost-hover border border-wine-deep/20 bg-cream/85 text-wine-deep'

  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </a>
  )
}

export function Logo({ className = '', withMark = true }: { className?: string; withMark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {withMark && <LogoMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />}
      <span className="whitespace-nowrap font-serif text-base font-semibold uppercase tracking-[0.1em] text-wine-deep sm:text-lg sm:tracking-[0.12em]">
        Mil Vezes{' '}
        <span className="font-hand text-[1.45em] font-normal normal-case tracking-normal text-wine">
          Sim!
        </span>
      </span>
    </span>
  )
}
