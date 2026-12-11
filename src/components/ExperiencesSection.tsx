import { useState } from 'react'
import { Camera, Flame, PartyPopper, RotateCw, Sparkles, Wand2 } from 'lucide-react'
import { img } from '../data/content'
import { Reveal, SectionHeader } from './ui'

const ROULETTE_ANSWERS = [
  'Claro que sim!',
  'SIM! Sem dúvida.',
  'Respira e vai!',
  'Melhor repensar...',
  'Com certeza não!',
  'Pergunta pras noivas no feed!',
]

const PANIC_LEVELS = [
  { level: 1, label: 'Noiva Zen', desc: 'Tudo sob controle, café quentinho e checklist em dia.' },
  { level: 2, label: 'Borboletas no Estômago', desc: 'Animada escolhendo paleta, músicas e detalhes.' },
  { level: 3, label: 'Planilha Aberta às 2h', desc: 'Comparando três fornecedores ao mesmo tempo.' },
  { level: 4, label: 'Alerta de Surto Leve', desc: 'Hora de desabafar no Confessionário e rir um pouco.' },
]

export function ExperiencesSection() {
  // Interactive Roulette
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [wheelAnswer, setWheelAnswer] = useState('Claro que sim!')

  // Interactive Panic Thermometer
  const [panicIndex, setPanicIndex] = useState(1)

  // Interactive Game Dilemma
  const [choice, setChoice] = useState<'A' | 'B' | null>(null)

  // Interactive Bride Studio dress tone preview
  const [studioStyle, setStudioStyle] = useState<'classico' | 'boho' | 'minimalista'>('classico')

  function spinWheel() {
    if (spinning) return
    setSpinning(true)
    const idx = Math.floor(Math.random() * ROULETTE_ANSWERS.length)
    setRotation((r) => r + 1080 + idx * 60)
    window.setTimeout(() => {
      setSpinning(false)
      setWheelAnswer(ROULETTE_ANSWERS[idx])
    }, 1500)
  }

  const currentPanic = PANIC_LEVELS[panicIndex]

  return (
    <section id="experiencias" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <Reveal>
          <SectionHeader
            kicker="Experiências e diversão"
            title={
              <>
                Porque a jornada também merece ser{' '}
                <em className="italic text-wine">celebrada.</em>
              </>
            }
            description="Organizar um casamento pode ser leve e divertido. Crie molduras para Stories, teste dilemas reais e divida momentos compartilháveis com outras noivas."
            align="center"
          />
        </Reveal>

        {/* Dynamic 2-row editorial grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {/* 1. Roleta do Sim ou Não */}
          <Reveal className="flex flex-col justify-between rounded-[2rem] border border-champagne bg-champagne/35 p-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-olive">
                <RotateCw size={13} aria-hidden /> Roleta do Sim ou Não
              </span>
              <h3 className="mt-2 font-serif text-2xl text-wine-deep">
                Na dúvida? Deixe a roleta decidir.
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                &ldquo;Devo fechar o vestido dos sonhos hoje?&rdquo;
              </p>
            </div>

            <div className="my-6 flex flex-col items-center">
              <div className="relative flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 z-10 h-0 w-0 border-x-[8px] border-t-[13px] border-x-transparent border-t-wine-deep"
                />
                <div
                  className="h-40 w-40 rounded-full border-4 border-cream shadow-md transition-transform duration-[1500ms]"
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)',
                    background:
                      'conic-gradient(#E9C3BA 0deg 60deg, #FAF7F0 60deg 120deg, #909873 120deg 180deg, #F3E8D6 180deg 240deg, #B39A62 240deg 300deg, #F4E1DC 300deg 360deg)',
                  }}
                />
                <button
                  type="button"
                  onClick={spinWheel}
                  className="pressable absolute grid h-14 w-14 place-items-center rounded-full border-2 border-gold bg-wine font-serif text-xs font-semibold uppercase tracking-wider text-cream shadow-md"
                >
                  Girar
                </button>
              </div>
              <p className="mt-4 rounded-full bg-cream px-4 py-1.5 font-serif text-lg font-medium text-wine-deep shadow-xs">
                {spinning ? 'Girando...' : wheelAnswer}
              </p>
            </div>
          </Reveal>

          {/* 2. Termômetro do Surto */}
          <Reveal delay={70} className="flex flex-col justify-between rounded-[2rem] border border-rose/60 bg-blush/35 p-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-wine">
                <Flame size={13} aria-hidden /> Termômetro do surto
              </span>
              <h3 className="mt-2 font-serif text-2xl text-wine-deep">
                Como está o seu nível hoje?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-cocoa">
                Registre o humor dos preparativos no seu perfil e compartilhe com quem entende.
              </p>
            </div>

            <div className="my-6 rounded-2xl border border-rose/50 bg-cream p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-wine-deep">{currentPanic.label}</span>
                <span className="font-mono text-[11px] font-semibold text-olive">
                  Nível {currentPanic.level}/4
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{currentPanic.desc}</p>
              <div className="mt-4 grid grid-cols-4 gap-1.5">
                {PANIC_LEVELS.map((p, idx) => (
                  <button
                    key={p.level}
                    type="button"
                    onClick={() => setPanicIndex(idx)}
                    aria-pressed={panicIndex === idx}
                    className={`pressable h-2.5 rounded-full transition-colors ${
                      idx <= panicIndex ? 'bg-wine' : 'bg-champagne'
                    }`}
                    aria-label={`Selecionar nível ${p.level}: ${p.label}`}
                  />
                ))}
              </div>
              <p className="mt-2.5 text-center text-[10px] uppercase tracking-wider text-muted">
                Toque nas barras para testar
              </p>
            </div>
          </Reveal>

          {/* 3. Jogo de Decisões e Consequências */}
          <Reveal delay={140} className="flex flex-col justify-between rounded-[2rem] border border-champagne bg-champagne/35 p-6 md:col-span-2 lg:col-span-1">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-olive">
                <Sparkles size={13} aria-hidden /> Jogo de decisões e consequências
              </span>
              <h3 className="mt-2 font-serif text-2xl text-wine-deep">
                Dilemas reais dos preparativos
              </h3>
              <p className="mt-2 rounded-xl bg-wine-deep px-3.5 py-2.5 font-serif text-base italic text-cream">
                &ldquo;Pediram para incluir mais 18 convidados na semana do casamento. O que você faz?&rdquo;
              </p>
            </div>

            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => setChoice('A')}
                className={`pressable w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                  choice === 'A'
                    ? 'border-wine bg-wine text-cream'
                    : 'border-champagne bg-cream text-wine-deep'
                }`}
              >
                A. Aceitar para manter a paz
              </button>
              <button
                type="button"
                onClick={() => setChoice('B')}
                className={`pressable w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                  choice === 'B'
                    ? 'border-wine bg-wine text-cream'
                    : 'border-champagne bg-cream text-wine-deep'
                }`}
              >
                B. Explicar com carinho que a lista fechou
              </button>

              <div className="min-h-[3.5rem] rounded-xl border border-gold/40 bg-cream px-3.5 py-2.5 text-xs text-cocoa">
                {choice === 'A' && 'Consequência: +2 mesas de buffet e um novo motivo para girar a Roleta!'}
                {choice === 'B' && 'Consequência: O orçamento agradece e sua paz no Dia C também.'}
                {!choice && 'Escolha A ou B para descobrir a consequência.'}
              </div>
            </div>
          </Reveal>

          {/* 4. Molduras personalizadas para Stories */}
          <Reveal className="card-lift flex items-center gap-4 rounded-3xl border border-champagne bg-cream p-5">
            <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-champagne shadow-sm">
              <img
                src={img.laugh}
                alt="Exemplo de moldura para Stories"
                width={160}
                height={200}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-x-1 bottom-1 rounded bg-cream/90 py-0.5 text-center font-hand text-xs text-wine">
                60 dias!
              </span>
            </div>
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive">
                <Camera size={12} aria-hidden /> Molduras para Stories
              </span>
              <h3 className="mt-1 font-serif text-xl text-wine-deep">Prontas para postar</h3>
              <p className="mt-1 text-xs leading-relaxed text-cocoa">
                Exporte sua contagem regressiva e momentos especiais em formatos pensados para os Stories.
              </p>
            </div>
          </Reveal>

          {/* 5. Estúdio de vestir a noiva */}
          <Reveal delay={60} className="card-lift flex flex-col justify-between rounded-3xl border border-champagne bg-cream p-5">
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive">
                <Wand2 size={12} aria-hidden /> Estúdio de vestir a noiva
              </span>
              <h3 className="mt-1 font-serif text-xl text-wine-deep">Brinque com o seu estilo</h3>
              <p className="mt-1 text-xs leading-relaxed text-cocoa">
                Experimente combinações de vestido, véu, buquê e cenário para inspirar o visual do grande dia.
              </p>
            </div>
            <div className="mt-3 flex gap-1.5">
              {(
                [
                  { id: 'classico', label: 'Clássico' },
                  { id: 'boho', label: 'Boho' },
                  { id: 'minimalista', label: 'Minimal' },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStudioStyle(s.id)}
                  className={`pressable rounded-full px-3 py-1 text-[10px] font-semibold transition-colors ${
                    studioStyle === s.id
                      ? 'bg-wine text-cream'
                      : 'bg-champagne/70 text-cocoa hover:text-wine-deep'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </Reveal>

          {/* 6. Mural Fechei! */}
          <Reveal delay={120} className="card-lift flex flex-col justify-between rounded-3xl border border-rose/70 bg-blush/40 p-5">
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-wine">
                <PartyPopper size={12} aria-hidden /> Mural Fechei!
              </span>
              <h3 className="mt-1 font-serif text-xl text-wine-deep">Cada contrato merece brinde</h3>
              <p className="mt-1 text-xs leading-relaxed text-cocoa">
                Fechou o espaço, o vestido ou o buffet? Compartilhe a conquista no mural e comemore com a comunidade.
              </p>
            </div>
            <p className="mt-3 inline-flex items-center gap-2 text-[11px] font-medium text-wine">
              <span className="h-1.5 w-1.5 rounded-full bg-wine" />
              Fotografia · Buffet · Vestido · Espaço · Decoração
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
