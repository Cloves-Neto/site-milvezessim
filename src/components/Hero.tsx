import { useState, type PointerEvent } from 'react'
import {
  LazyMotion,
  domAnimation,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react'
import {
  ArrowRight,
  CalendarHeart,
  Check,
  CheckSquare,
  Heart,
  MessageCircle,
  Sparkles,
  Wallet,
} from 'lucide-react'
import { APP_URL, img } from '../data/content'
import { Button } from './ui'

type HeroTab = 'feed' | 'checklist' | 'cronometro'

export function Hero() {
  const [tab, setTab] = useState<HeroTab>('feed')
  const [liked, setLiked] = useState(false)
  const [doneTasks, setDoneTasks] = useState<number[]>([0])
  const reduceMotion = useReducedMotion()

  // Subtle decorative spring parallax on desktop pointer move (disabled on reduced motion)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const cardX = useSpring(rawX, { stiffness: 110, damping: 18 })
  const cardY = useSpring(rawY, { stiffness: 110, damping: 18 })
  const pillX = useSpring(useMotionValue(0), { stiffness: 90, damping: 16 })

  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    if (reduceMotion || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    rawX.set(nx * -14)
    rawY.set(ny * -10)
    pillX.set(nx * 10)
  }

  function handlePointerLeave() {
    rawX.set(0)
    rawY.set(0)
    pillX.set(0)
  }

  const miniTasks = [
    'Reservar espaço da cerimônia',
    'Confirmar degustação do buffet',
    'Primeira prova do vestido',
  ]

  function toggleTask(idx: number) {
    setDoneTasks((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]))
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <section
        id="topo"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative overflow-hidden bg-champagne/55 pt-24 pb-14 sm:pt-28 sm:pb-16 lg:min-h-[90vh] lg:pt-24 lg:pb-0"
      >
        {/* Subtle editorial radial warmth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blush/55 blur-3xl lg:h-[28rem] lg:w-[28rem]"
        />

        <div className="mx-auto grid max-w-[92rem] items-stretch lg:min-h-[82vh] lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="relative z-10 flex flex-col justify-center px-5 pt-4 pb-10 sm:px-8 md:px-10 lg:col-span-6 lg:py-16 lg:pr-14 lg:pl-12 xl:pr-20 xl:pl-16">
            <div className="hero-enter flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose/80 bg-cream/90 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-wine">
                <Sparkles size={11} aria-hidden /> Rede social para noivas
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-olive">
                Comunidade · Planejamento
              </span>
            </div>

            <h1 className="hero-enter hero-d1 mt-6 font-serif text-[2.45rem] font-normal leading-[1.03] tracking-[-0.02em] text-wine-deep xsm:text-[2.75rem] sm:text-6xl lg:text-[3.85rem] xl:text-[4.5rem]">
              Seu casamento merece uma jornada tão especial quanto o{' '}
              <em className="italic text-wine">grande dia.</em>
            </h1>

            <p className="hero-enter hero-d2 mt-5 max-w-xl text-[0.98rem] leading-relaxed text-cocoa sm:mt-6 sm:text-lg">
              Uma comunidade feita para noivas compartilharem experiências, encontrarem inspiração e organizarem cada detalhe do casamento em um só lugar.
            </p>

            <div className="hero-enter hero-d3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={APP_URL} className="w-full sm:w-auto">
                Comece sua jornada <ArrowRight size={15} aria-hidden />
              </Button>
              <Button href="#ferramentas" variant="ghost" className="w-full sm:w-auto">
                Conheça a plataforma
              </Button>
            </div>

            {/* Clean editorial index strip */}
            <dl className="hero-enter hero-d4 mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-wine-deep/12 pt-6 sm:gap-6">
              <div>
                <dt className="font-serif text-lg font-medium text-wine-deep sm:text-xl">Comunidade</dt>
                <dd className="mt-0.5 text-xs leading-snug text-muted">Feed, mural e desabafos</dd>
              </div>
              <div>
                <dt className="font-serif text-lg font-medium text-wine-deep sm:text-xl">Planejamento</dt>
                <dd className="mt-0.5 text-xs leading-snug text-muted">Checklist, finanças e Dia C</dd>
              </div>
              <div>
                <dt className="font-serif text-lg font-medium text-wine-deep sm:text-xl">Experiências</dt>
                <dd className="mt-0.5 text-xs leading-snug text-muted">Stories, roleta e jogos</dd>
              </div>
            </dl>
          </div>

          {/* Right Full-bleed Magazine Photography + Living Product Composition */}
          <div className="relative px-4 sm:px-8 lg:col-span-6 lg:px-0">
            <div className="hero-photo-reveal relative h-[22rem] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-30px_rgba(78,28,35,0.38)] sm:h-[28rem] lg:h-full lg:min-h-[38rem] lg:rounded-none lg:rounded-tl-[3.25rem]">
              <img
                src={img.veil}
                alt="Noiva com véu sob luz natural"
                width={900}
                height={1100}
                decoding="sync"
                className="h-full w-full object-cover object-[50%_18%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/55 via-wine-deep/10 to-transparent"
              />

              {/* Subtle editorial caption top-right */}
              <div className="absolute top-4 right-4 hidden items-center gap-2 rounded-full border border-cream/35 bg-wine-deep/45 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-cream backdrop-blur-md sm:inline-flex lg:top-7 lg:right-7">
                <span className="h-1.5 w-1.5 rounded-full bg-rose" />
                Mil momentos antes do SIM
              </div>
            </div>

            {/* Floating Countdown Pill (top-left of photo on desktop, compact pill on mobile) */}
            <m.div
              style={reduceMotion ? undefined : { x: pillX }}
              className="hero-enter hero-d3 relative z-20 mx-auto -mt-12 mb-3 flex w-[92%] max-w-[21rem] items-center justify-between rounded-2xl border border-cream/90 bg-cream/95 px-4 py-2.5 shadow-[0_18px_40px_-14px_rgba(78,28,35,0.32)] backdrop-blur-md lg:absolute lg:top-10 lg:-left-12 lg:mx-0 lg:mt-0 lg:mb-0 lg:w-auto lg:min-w-[15.5rem]"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-olive/12 text-olive">
                  <CalendarHeart size={16} aria-hidden />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-olive">
                    Contagem regressiva
                  </p>
                  <p className="font-serif text-lg font-semibold leading-tight tabular-nums text-wine-deep">
                    124 dias para o SIM
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-blush px-2 py-0.5 text-[10px] font-semibold text-wine">
                Stories
              </span>
            </m.div>

            {/* Interactive Product Bridge Card */}
            <m.div
              style={reduceMotion ? undefined : { x: cardX, y: cardY }}
              className="hero-enter hero-d4 relative z-20 mx-auto w-full max-w-[23rem] rounded-[1.85rem] border border-cream/90 bg-cream/96 p-4 shadow-[0_32px_70px_-20px_rgba(78,28,35,0.42)] backdrop-blur-md sm:p-5 lg:absolute lg:bottom-10 lg:-left-20 lg:mx-0 lg:w-[23.5rem] xl:-left-24"
            >
              {/* Mini app top bar + interactive tab switcher */}
              <div className="flex items-center justify-between gap-2 border-b border-champagne pb-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Por dentro do app · Demo
                </span>
                <div className="inline-flex rounded-full bg-champagne/75 p-0.5" role="tablist" aria-label="Prévia do aplicativo">
                  {(
                    [
                      { id: 'feed', label: 'Feed' },
                      { id: 'checklist', label: 'Checklist' },
                      { id: 'cronometro', label: 'Finanças' },
                    ] as const
                  ).map((item) => {
                    const active = tab === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setTab(item.id)}
                        className={`pressable rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                          active ? 'bg-wine text-cream' : 'text-cocoa hover:text-wine-deep'
                        }`}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Tab 1: Feed */}
              {tab === 'feed' && (
                <div className="mt-3.5">
                  <div className="flex gap-3">
                    <img
                      src={img.dress}
                      alt="Prévia de publicação da prova do vestido"
                      width={84}
                      height={84}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-semibold text-wine-deep">@mariana.sim</p>
                        <span className="rounded-full bg-blush px-2 py-0.5 text-[9px] font-semibold text-wine">
                          Vestido
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-snug text-cocoa">
                        Primeira prova concluída! Quem mais chorou quando colocou o véu?
                      </p>
                      <div className="mt-2.5 flex items-center gap-3.5 text-[11px] text-muted">
                        <button
                          type="button"
                          onClick={() => setLiked((v) => !v)}
                          aria-pressed={liked}
                          className="pressable inline-flex items-center gap-1 font-semibold text-wine"
                        >
                          <Heart size={13} className={liked ? 'fill-wine text-wine' : ''} />
                          <span className="tabular-nums">{liked ? 39 : 38}</span>
                        </button>
                        <span className="inline-flex items-center gap-1">
                          <MessageCircle size={13} aria-hidden /> 12
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Checklist */}
              {tab === 'checklist' && (
                <div className="mt-3.5 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-wine-deep">
                      <CheckSquare size={13} className="text-olive" /> Checklist inteligente
                    </span>
                    <span className="font-semibold tabular-nums text-olive">
                      {Math.round((doneTasks.length / miniTasks.length) * 100)}%
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {miniTasks.map((task, idx) => {
                      const done = doneTasks.includes(idx)
                      return (
                        <li key={task}>
                          <button
                            type="button"
                            onClick={() => toggleTask(idx)}
                            className="pressable flex w-full items-center gap-2 rounded-xl bg-champagne/55 px-2.5 py-1.5 text-left text-[11px] text-cocoa"
                          >
                            <span
                              className={`grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors ${
                                done ? 'border-olive bg-olive text-cream' : 'border-cocoa/30 bg-cream'
                              }`}
                            >
                              {done && <Check size={10} />}
                            </span>
                            <span className={done ? 'line-through opacity-60' : ''}>{task}</span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}

              {/* Tab 3: Finanças */}
              {tab === 'cronometro' && (
                <div className="mt-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-wine-deep">
                      <Wallet size={13} className="text-olive" /> Controle financeiro
                    </span>
                    <span className="text-[11px] font-semibold tabular-nums text-olive">62% alocado</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-champagne">
                    <div className="h-full w-[62%] rounded-full bg-wine" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-xl bg-champagne/55 px-3 py-2">
                      <p className="text-[10px] text-muted">Contratos fechados</p>
                      <p className="font-serif text-base font-semibold text-wine-deep">6 itens</p>
                    </div>
                    <div className="rounded-xl bg-champagne/55 px-3 py-2">
                      <p className="text-[10px] text-muted">Orçamentos coletivos</p>
                      <p className="font-serif text-base font-semibold text-olive">Por cidade</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Footer note inside bridge card */}
              <div className="mt-3.5 flex items-center justify-between border-t border-champagne pt-2.5 text-[11px]">
                <span className="text-muted">Toque nas abas para experimentar</span>
                <a
                  href={APP_URL}
                  className="font-semibold text-wine underline-offset-4 hover:underline"
                >
                  Abrir app →
                </a>
              </div>
            </m.div>
          </div>
        </div>
      </section>
    </LazyMotion>
  )
}
