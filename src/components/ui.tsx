import { useEffect, useRef, type ReactNode, type ElementType } from 'react'
import { LogoMark } from './LogoMark'

/** Aplica animação de entrada suave quando o elemento entra na viewport. */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: ElementType }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-visible'); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</Tag>
}

export function Polaroid({ src, alt, caption, className = '', tape = true }: { src: string; alt: string; caption?: string; className?: string; tape?: boolean }) {
  return (
    <figure className={`polaroid relative hover:rotate-0 hover:scale-[1.03] ${className}`}>
      {tape && <span className="tape" aria-hidden />}
      <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      {caption && <figcaption className="absolute bottom-1.5 left-0 right-0 text-center font-hand text-2xl text-wine">{caption}</figcaption>}
    </figure>
  )
}

/** Foto em moldura de arco com filete dourado. */
export function ArchPhoto({ src, alt, className = '', priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`arch-frame ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        className="arch h-full w-full object-cover"
      />
    </div>
  )
}

/** Cabeçalho de seção estilo convite: kicker + título + script opcional. */
export function SectionTitle({ kicker, children, script, center = true, light = false }: { kicker: string; children: ReactNode; script?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={center ? 'text-center' : ''}>
      <p className={`kicker ${light ? 'text-cream/80' : ''}`}>{kicker}</p>
      <div className={`divider my-4 ${center ? 'mx-auto max-w-xs' : 'max-w-[12rem]'}`} aria-hidden>♡</div>
      <h2 className={`font-serif text-[2rem] font-normal leading-[1.1] xsm:text-4xl md:text-5xl ${light ? 'text-cream' : 'text-wine'}`}>{children}</h2>
      {script && <p className={`mt-3 font-hand text-2xl sm:text-3xl ${light ? 'text-rose' : 'text-gold'}`}>{script}</p>}
    </div>
  )
}

export function Button({ href, children, variant = 'primary', className = '' }: { href: string; children: ReactNode; variant?: 'primary' | 'ghost'; className?: string }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.68rem] font-medium uppercase tracking-[0.2em] sm:tracking-[0.22em] whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine'
  const styles = variant === 'primary'
    ? 'bg-wine text-cream hover:bg-wine/90 hover:-translate-y-0.5 shadow-md shadow-wine/20'
    : 'border border-gold/60 text-cocoa hover:bg-champagne/40'
  return <a href={href} className={`${base} ${styles} ${className}`}>{children}</a>
}

export function Florals({ side, className = '' }: { side: 'left' | 'right'; className?: string }) {
  return <img src={`/images/floral-${side}.jpg`} alt="" aria-hidden loading="lazy" className={`florals absolute ${className}`} />
}

export function Logo({ className = '', withMark = true }: { className?: string; withMark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {withMark && <LogoMark className="h-9 w-9 shrink-0 sm:h-11 sm:w-11" />}
      <span className="whitespace-nowrap font-serif text-base font-semibold uppercase tracking-[0.1em] text-wine sm:text-lg sm:tracking-[0.12em]">
        Mil Vezes <span className="font-hand text-[1.5em] font-normal normal-case tracking-normal">Sim!</span>
      </span>
    </span>
  )
}
