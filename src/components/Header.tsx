import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from './ui'
import { navLinks } from '../data/content'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'bg-cream/90 backdrop-blur-md shadow-sm' : ''}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-5 md:px-8 lg:py-4" aria-label="Principal">
        <a href="#topo" aria-label="Mil Vezes Sim — início"><Logo /></a>
        <ul className="hidden items-center gap-4 dxs:flex lg:gap-6 xl:gap-8">
          {navLinks.map(l => (
            <li key={l.href}><a href={l.href} className="whitespace-nowrap text-[0.65rem] uppercase tracking-[0.2em] text-cocoa transition-colors hover:text-wine lg:text-[0.68rem] lg:tracking-[0.25em]">{l.label}</a></li>
          ))}
          <li><a href="https://app.milvezessim.tech" className="whitespace-nowrap rounded-full bg-wine px-4 py-2.5 text-[0.63rem] uppercase tracking-[0.18em] text-cream transition hover:bg-wine/90 lg:px-5 lg:text-[0.65rem] lg:tracking-[0.2em]">Conhecer</a></li>
        </ul>
        <button className="p-2 text-wine dxs:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <div id="menu-mobile" className={`overflow-hidden transition-[max-height] duration-500 dxs:hidden ${open ? 'max-h-96' : 'max-h-0'}`}>
        <ul className="flex flex-col gap-1 px-5 pb-6">
          {navLinks.map(l => (
            <li key={l.href}><a onClick={() => setOpen(false)} href={l.href} className="block py-3 font-serif text-2xl text-wine">{l.label}</a></li>
          ))}
          <li className="pt-3"><a onClick={() => setOpen(false)} href="https://app.milvezessim.tech" className="block rounded-full bg-wine py-3 text-center text-cream">Conhecer</a></li>
        </ul>
      </div>
    </header>
  )
}
