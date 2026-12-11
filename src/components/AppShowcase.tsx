import { ArrowRight, Smartphone } from 'lucide-react'
import { Button, Reveal, SectionTitle } from './ui'

const APP_URL = 'https://app.milvezessim.tech'

const screens = [
  {
    src: '/app-preview/jardim.jpg',
    title: 'Jardim da Noiva',
    subtitle: 'Menu interativo com seu avatar',
  },
  {
    src: '/app-preview/cronometro.png',
    title: 'Cronômetro dos Casais',
    subtitle: 'Contagem regressiva + Stories',
  },
  {
    src: '/app-preview/roleta.png',
    title: 'Roleta das Decisões',
    subtitle: 'Tire dúvidas e compartilhe',
  },
  {
    src: '/app-preview/mural.png',
    title: 'Mural das Noivinhas',
    subtitle: 'Recados e desabafos do dia',
  },
  {
    src: '/app-preview/jogo.png',
    title: 'Ação & Consequência',
    subtitle: 'Dilemas com Ranking Diário',
  },
]

export function AppShowcase() {
  return (
    <section id="app" className="paper relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <SectionTitle kicker="Por dentro do app" script="feito para o seu celular">
            Conheça o App Mil Vezes Sim
          </SectionTitle>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 xsm:grid-cols-2 md:mt-16 lg:grid-cols-5">
          {screens.map((screen, idx) => (
            <Reveal key={screen.title} delay={idx * 70}>
              <article className="group flex flex-col items-center text-center">
                <div className="relative w-full max-w-[13.5rem] overflow-hidden rounded-[2rem] border-[5px] border-wine/85 bg-cream p-1 shadow-[0_20px_40px_-20px_rgba(75,34,42,0.45)] transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="mx-auto mb-1 h-1.5 w-12 rounded-full bg-wine/30" />
                  <div className="overflow-hidden rounded-[1.5rem]">
                    <img
                      src={screen.src}
                      alt={screen.title}
                      loading="lazy"
                      className="aspect-[9/16] w-full object-cover object-top"
                    />
                  </div>
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-wine">{screen.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-cocoa/80">{screen.subtitle}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center">
            <p className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-cocoa/80">
              <Smartphone size={15} className="text-gold" aria-hidden />
              PWA otimizado para iPhone e Android
            </p>
            <Button href={APP_URL} className="mt-1">
              Conhecer <ArrowRight size={14} aria-hidden />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
