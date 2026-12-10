import { CalendarHeart, Images, Lightbulb, Sparkles, type LucideIcon } from 'lucide-react'
import { Reveal, SectionTitle } from './ui'

const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Images, title: 'Um mural cheio de histórias', text: 'Compartilhe fotos, momentos, descobertas, dicas e experiências com outras noivas.' },
  { icon: Sparkles, title: 'Desafios e brincadeiras', text: 'Participe de jogos, roletas de perguntas e desafios divertidos que transformam sua jornada em experiências compartilhadas.' },
  { icon: Lightbulb, title: 'Inspirações de verdade', text: 'Descubra ideias, referências, dicas e experiências compartilhadas por outras mulheres.' },
  { icon: CalendarHeart, title: 'Sua contagem regressiva', text: 'Acompanhe os dias que faltam para o casamento e registre cada etapa dessa jornada com fotografias e molduras especiais.' },
]

export function Features() {
  return (
    <section id="recursos" className="paper py-20 md:py-28 xl:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <SectionTitle kicker="O que você vai encontrar" script="viver a jornada, não só organizar">
            Um lugar feito para a sua história
          </SectionTitle>
        </Reveal>
        <div className="mt-12 grid gap-y-12 sm:grid-cols-2 sm:gap-x-6 md:mt-16 dxs:grid-cols-4 dxs:gap-x-0 dxs:divide-x dxs:divide-gold/30">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <article className="group mx-auto flex h-full max-w-xs flex-col items-center px-3 text-center dxs:max-w-none lg:px-4 xl:px-6">
                <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-white transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-blush">
                  <f.icon className="text-gold transition-colors group-hover:text-wine" size={26} strokeWidth={1.3} aria-hidden />
                </span>
                <span className="mt-5 font-serif text-sm italic text-gold">0{i + 1}</span>
                <h3 className="mt-1 font-serif text-sm uppercase leading-relaxed tracking-[0.15em] text-wine xl:tracking-[0.2em]">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed">{f.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
