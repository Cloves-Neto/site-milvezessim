import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Logo } from './ui'
import { APP_URL, navLinks } from '../data/content'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled || open
          ? 'border-b border-champagne/90 bg-cream/92 shadow-[0_8px_28px_-18px_rgba(78,28,35,0.22)] backdrop-blur-md'
          : 'border-b border-transparent bg-cream/65 backdrop-blur-sm'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 md:px-8"
        aria-label="Navegação principal"
      >
        <a
          href="#topo"
          aria-label="Mil Vezes Sim — voltar ao topo"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine"
        >
          <Logo />
        </a>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="whitespace-nowrap text-[0.72rem] font-medium uppercase tracking-[0.18em] text-cocoa transition-colors duration-150 hover:text-wine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={APP_URL}
              className="pressable btn-primary-hover inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-wine px-5 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-cream"
            >
              Comece sua jornada <ArrowRight size={13} aria-hidden />
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="pressable grid h-10 w-10 place-items-center rounded-full border border-champagne bg-cream/90 text-wine-deep lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu using transform + opacity (no max-height layout animation) */}
      <div
        id="menu-mobile"
        aria-hidden={!open}
        className={`fixed inset-x-0 top-[61px] origin-top border-b border-champagne bg-cream/98 px-5 pt-4 pb-6 shadow-xl backdrop-blur-md transition-[opacity,transform] duration-200 lg:hidden ${
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-out)' }}
      >
        <ul className="flex flex-col divide-y divide-champagne/80">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                href={link.href}
                className="block py-3.5 font-serif text-2xl text-wine-deep transition-colors hover:text-wine"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <a
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            href={APP_URL}
            className="pressable btn-primary-hover flex w-full items-center justify-center gap-2 rounded-full bg-wine py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-cream"
          >
            Comece sua jornada <ArrowRight size={14} aria-hidden />
          </a>
        </div>
      </div>
    </header>
  )
}
