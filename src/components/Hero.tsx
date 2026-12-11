import { ArrowRight, BookHeart, CalendarHeart, Heart, Sparkles } from 'lucide-react'
import { ArchPhoto, Button, Florals } from './ui'
import { img } from '../data/content'

const notes = [
  { icon: BookHeart, label: 'Diário de uma noiva' },
  { icon: CalendarHeart, label: 'Faltam X dias!' },
  { icon: Heart, label: 'Uma história de amor' },
  { icon: Sparkles, label: 'Mil momentos antes do SIM' },
]

export function Hero() {
  return (
    <section id="topo" className="paper relative overflow-hidden pt-20 pb-14 sm:pt-24 md:pt-28 md:pb-16">
      <div className="relative mx-auto max-w-6xl px-3 xsm:px-4 md:px-8">
        {/* Cartão em arco suave */}
        <div className="relative rounded-b-[2rem] rounded-t-[4rem] border border-gold/30 bg-cream/80 px-5 pb-12 pt-12 shadow-[0_30px_60px_-30px_rgba(105,83,77,.35)] sm:rounded-t-[5.5rem] sm:px-10 sm:pt-16 md:rounded-b-[2.5rem] dxs:rounded-t-[7rem] dxs:px-10 lg:rounded-t-[8rem] lg:px-12 xl:rounded-t-[9rem] xl:px-16 2xl:px-24">
          <p className="absolute left-8 top-32 hidden max-w-[7rem] font-serif text-[0.65rem] uppercase leading-5 tracking-[0.3em] text-cocoa/70 2xl:block">
            Histórias<br />Desafios<br />Inspirações<br />Memórias<br />Juntas
          </p>
          <p className="absolute right-8 top-10 hidden rotate-[-8deg] font-hand text-3xl leading-tight text-gold 2xl:block">Mil momentos<br />antes do sim</p>

          <div className="grid items-center gap-10 dxs:grid-cols-[1.15fr_.85fr] dxs:gap-8 lg:gap-10 xl:gap-14">
            <div className="relative z-10 text-center dxs:text-left">
              <h1 className="font-serif text-[2.2rem] font-normal leading-[1.05] text-wine xsm:text-[2.65rem] sm:text-6xl dxs:text-[3.2rem] lg:text-[3.6rem] xl:text-[4.4rem]">
                Seu casamento começa <span className="font-hand text-gold">muito antes</span> do altar.
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-[1.05rem] dxs:mx-0">
                Uma comunidade feita para compartilhar histórias, viver experiências, trocar ideias e aproveitar cada momento da jornada até o tão esperado <strong className="font-semibold text-wine">SIM</strong>.
              </p>
              <div className="mx-auto mt-8 flex w-full max-w-xs flex-col justify-center gap-3 sm:mx-0 sm:max-w-none sm:flex-row dxs:justify-start">
                <Button href="https://app.milvezessim.tech" className="w-full sm:w-auto">Conhecer <ArrowRight size={14} aria-hidden /></Button>
                <Button href="#app" variant="ghost" className="w-full sm:w-auto">Ver telas do app</Button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[16.5rem] xsm:max-w-[18.5rem] sm:max-w-sm">
              <ArchPhoto src={img.laugh} alt="Noiva sorrindo espontaneamente" className="aspect-[3/4] w-full" priority />
              <span className="floaty absolute left-0 bottom-10 rotate-[-6deg] rounded-sm bg-white px-3 py-1.5 font-hand text-xl text-wine shadow-md sm:-left-6 sm:bottom-12 sm:px-4 sm:py-2 sm:text-2xl">Diário de uma noiva</span>
              <span className="absolute right-0 top-14 rotate-6 rounded-full bg-wine px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-cream shadow-md sm:-right-4 sm:top-24">Faltam X dias!</span>
            </div>
          </div>
        </div>
        <Florals side="left" className="sway -bottom-6 -left-10 w-40 sm:-left-16 sm:w-60 lg:-left-24 lg:w-80 xl:w-96" />
        <Florals side="right" className="-bottom-6 -right-10 w-36 sm:-right-16 sm:w-56 lg:-right-24 lg:w-72 xl:w-80" />
      </div>

      {/* Faixa de ícones com divisores */}
      <ul className="relative z-10 mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-y-8 px-4 md:mt-14 md:grid-cols-4 md:divide-x md:divide-gold/30">
        {notes.map(n => (
          <li key={n.label} className="flex flex-col items-center gap-3 px-3 text-center sm:px-4">
            <n.icon size={26} strokeWidth={1.2} className="text-gold" aria-hidden />
            <span className="kicker text-[0.62rem] leading-5 sm:text-[0.65rem]">{n.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
