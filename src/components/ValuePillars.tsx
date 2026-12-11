import { CalendarCheck2, HeartHandshake, Sparkles } from 'lucide-react'
import { img } from '../data/content'
import { Reveal, SectionHeader } from './ui'

export function ValuePillars() {
  return (
    <section id="pilares" className="bg-champagne/45 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <Reveal>
          <SectionHeader
            kicker="O ecossistema Mil Vezes Sim"
            title={
              <>
                Mais do que planejar um casamento.{' '}
                <em className="italic text-wine">Viver cada etapa com outras noivas.</em>
              </>
            }
            description="A comunidade é o nosso diferencial. O planejamento traz tranquilidade. As experiências tornam cada fase memorável."
          />
        </Reveal>

        {/* Asymmetric editorial bento — 3 genuinely distinct visual compositions */}
        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-12">
          {/* Pillar 1: Comunidade (Wide editorial feature with photo) */}
          <Reveal className="card-lift overflow-hidden rounded-[2rem] border border-rose/60 bg-cream lg:col-span-7">
            <div className="grid h-full sm:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-wine">
                    <HeartHandshake size={13} aria-hidden /> 01 · Comunidade
                  </span>
                  <h3 className="mt-4 font-serif text-3xl text-wine-deep sm:text-[2.15rem]">
                    Um lugar onde você não vive os preparativos sozinha.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cocoa sm:text-base">
                    Um espaço para compartilhar experiências, conhecer outras noivas, trocar ideias, pedir opiniões sinceras e celebrar cada conquista.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-medium text-wine-deep">
                  {['Feed social', 'Mural Fechei!', 'Confessionário', 'Desapega Noiva'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-champagne bg-champagne/65 px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative min-h-[14rem] sm:col-span-5">
                <img
                  src={img.friends}
                  alt="Noiva compartilhando alegria com amigas"
                  width={480}
                  height={560}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Pillar 2: Planejamento (Deep wine editorial contrast block) */}
          <Reveal
            delay={80}
            className="card-lift flex flex-col justify-between rounded-[2rem] bg-wine-deep p-6 text-cream sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose">
                <CalendarCheck2 size={13} aria-hidden /> 02 · Planejamento
              </span>
              <h3 className="mt-4 font-serif text-3xl text-cream sm:text-[2.15rem]">
                Clareza para decidir sem perder a leveza.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
                Ferramentas para organizar tarefas, acompanhar o orçamento, controlar despesas, comparar referências coletivas e planejar o grande dia.
              </p>
            </div>

            <div className="mt-8 space-y-2.5 rounded-2xl border border-cream/15 bg-cream/8 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-cream/85">Progresso dos preparativos</span>
                <span className="font-semibold tabular-nums text-rose">Etapas claras</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-cream/15">
                <div className="h-full w-3/4 rounded-full bg-rose" />
              </div>
              <p className="text-[11px] text-cream/70">
                Checklist inteligente · Controle financeiro · Orçamentos · Dia C · Calculadoras
              </p>
            </div>
          </Reveal>

          {/* Pillar 3: Experiências (Full-width horizontal interactive strip) */}
          <Reveal
            delay={140}
            className="card-lift rounded-[2rem] border border-olive/25 bg-cream p-6 sm:p-8 lg:col-span-12"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-olive/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-olive">
                  <Sparkles size={13} aria-hidden /> 03 · Experiências
                </span>
                <h3 className="mt-3 font-serif text-3xl text-wine-deep">
                  Momentos leves para rir, decidir e compartilhar nos Stories.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cocoa sm:text-base">
                  Recursos interativos, molduras personalizadas, jogos, roleta de decisões e rituais que transformam a espera em diversão compartilhável.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
                {[
                  { title: 'Molduras para Stories', sub: '3 estilos exportáveis' },
                  { title: 'Termômetro do surto', sub: 'Do Zen ao Caos' },
                  { title: 'Roleta Sim ou Não', sub: 'Decida com humor' },
                  { title: 'Jogo de decisões', sub: 'Dilemas reais de noiva' },
                  { title: 'Estúdio da noiva', sub: 'Monte seu visual' },
                  { title: 'Mural Fechei!', sub: 'Celebre cada contrato' },
                ].map((exp) => (
                  <div
                    key={exp.title}
                    className="rounded-2xl border border-champagne bg-champagne/35 px-4 py-3.5"
                  >
                    <p className="font-serif text-lg font-medium leading-tight text-wine-deep">
                      {exp.title}
                    </p>
                    <p className="mt-1 text-xs text-muted">{exp.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
