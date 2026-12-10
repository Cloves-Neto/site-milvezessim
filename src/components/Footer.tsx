import { Instagram } from 'lucide-react'
import { Florals, Logo } from './ui'
import { INSTAGRAM_URL } from '../data/content'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cream pt-16 pb-10 text-center sm:pt-20">
      <Florals side="left" className="-bottom-4 -left-14 w-36 sm:-left-16 sm:w-48 md:w-72" />
      <Florals side="right" className="-bottom-4 -right-14 w-36 sm:-right-16 sm:w-48 md:w-72" />
      <div className="relative z-10 mx-auto max-w-2xl px-5">
        <Logo className="text-2xl" />
        <p className="kicker mt-6 leading-7">Crie memórias. Compartilhe histórias.<br />Viva cada SIM.</p>
        <div className="divider mx-auto my-6 max-w-[10rem]" aria-hidden>♡</div>
        <nav aria-label="Rodapé" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[0.68rem] uppercase tracking-[0.2em] sm:text-xs">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-wine"><Instagram size={16} aria-hidden /> @milvezesim</a>
          <a id="privacidade" href="/privacidade" className="transition hover:text-wine">Política de privacidade</a>
          <a href="/termos" className="transition hover:text-wine">Termos de uso</a>
        </nav>
        <p className="mt-10 text-xs text-cocoa/60">© {new Date().getFullYear()} Mil Vezes Sim. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
