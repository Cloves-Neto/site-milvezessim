import { useEffect, useRef, useState } from 'react'
import { LazyMotion, domAnimation, m, AnimatePresence, useInView, useReducedMotion } from 'motion/react'
import { Award, Camera, Heart, MousePointer2, RefreshCw, Share2, Swords, Trophy } from 'lucide-react'
import { Reveal, SectionTitle } from './ui'
import { img } from '../data/content'

/**
 * Demonstrações animadas em loop (estilo "vídeo de interação").
 * Não são interativas: pointer-events desativados e conteúdo decorativo para leitores de tela.
 * Só animam enquanto visíveis na tela e respeitam prefers-reduced-motion.
 */

/** Avança passos em loop enquanto o elemento está visível. */
function useLoop(durations: number[]) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-15% 0px' })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!inView || reduce) return
    const t = setTimeout(() => setStep(s => (s + 1) % durations.length), durations[step])
    return () => clearTimeout(t)
  }, [step, inView, reduce, durations])
  return { ref, step: reduce ? durations.length - 1 : step }
}

const slices = ['#E8C3BE', '#F5EBDD', '#919B72', '#FBF6EF', '#B39A62', '#F5EBDD', '#E8C3BE', '#FBF6EF']
const wheelGrad = `conic-gradient(${slices.map((c, i) => `${c} ${i * 45}deg ${(i + 1) * 45}deg`).join(',')})`

const wheelScript = [
  { q: 'Vou conseguir emagrecer até o casamento?', a: 'Só depois do bolo. 🎂' },
  { q: 'Ele vai chorar no altar?', a: 'SIM! Mil vezes sim! 💍' },
  { q: 'Posso convidar o ex?', a: 'Tá doida?!' },
]
// passos: 0 digitando · 1 toque no botão · 2 girando · 3 resposta · 4 compartilhar
const WHEEL_STEPS = [2200, 700, 2000, 1800, 1600]

function WheelDemo() {
  const { ref, step } = useLoop(WHEEL_STEPS)
  const [round, setRound] = useState(0)
  useEffect(() => { if (step === 0) setRound(r => r + 1) }, [step])
  const s = wheelScript[round % wheelScript.length]

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative">
        <span className="absolute left-1/2 -top-2 z-10 h-0 w-0 -translate-x-1/2 border-x-[9px] border-t-[16px] border-x-transparent border-t-wine" />
        <m.div
          className="h-44 w-44 rounded-full border-[6px] border-white shadow-xl will-change-transform xl:h-52 xl:w-52"
          style={{ background: wheelGrad }}
          animate={{ rotate: step >= 2 ? round * 1440 + 1440 + 200 : round * 1440 }}
          transition={step === 2 ? { duration: 2, ease: [0.17, 0.67, 0.2, 1] } : { duration: 0 }}
        >
          <div className="grid h-full w-full place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-wine font-hand text-2xl text-cream">sim</span></div>
        </m.div>
      </div>

      <div className="relative mt-6 w-full max-w-xs">
        <div className="truncate rounded-full bg-white px-4 py-2.5 text-left text-sm text-cocoa shadow-sm">
          {step === 0
            ? <m.span key={round} className="inline-block overflow-hidden whitespace-nowrap align-bottom" initial={{ maxWidth: 0 }} animate={{ maxWidth: 260 }} transition={{ duration: 1.8, ease: 'linear' }}>{s.q}</m.span>
            : <span>{s.q}</span>}
          {step === 0 && <m.span className="ml-0.5 inline-block h-4 w-px bg-wine align-middle" animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} />}
        </div>
        <m.div className="mt-2 flex items-center justify-center gap-2 rounded-full bg-wine py-2.5 text-[0.65rem] uppercase tracking-[0.2em] text-cream"
          animate={{ scale: step === 1 ? 0.94 : 1 }} transition={{ type: 'spring', stiffness: 500, damping: 20 }}>
          <RefreshCw size={14} className={step === 2 ? 'animate-spin' : ''} /> {step === 2 ? 'Girando...' : 'Girar a roleta'}
        </m.div>
        {/* cursor fake */}
        <m.div className="absolute z-20 text-wine drop-shadow"
          animate={step === 1 ? { left: '55%', top: 52, opacity: 1 } : step === 4 ? { left: '62%', top: 150, opacity: 1 } : { left: '85%', top: 10, opacity: step === 0 ? 0.0 : 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}>
          <MousePointer2 size={20} className="fill-white" />
        </m.div>
      </div>

      <div className="mt-4 h-28 w-full max-w-xs">
        <AnimatePresence mode="wait">
          {step >= 3 && (
            <m.div key={round} initial={{ opacity: 0, y: 12, rotate: -4, scale: 0.9 }} animate={{ opacity: 1, y: 0, rotate: -1, scale: 1 }} exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }} className="rounded-lg bg-white px-4 py-3 text-center shadow-md">
              <p className="font-hand text-2xl leading-tight text-wine xl:text-3xl">{s.a}</p>
              <m.span className="mt-1 inline-flex items-center gap-1.5 text-[0.65rem] uppercase tracking-widest text-wine"
                animate={{ scale: step === 4 ? [1, 0.9, 1.1, 1] : 1 }} transition={{ duration: 0.6 }}>
                <Share2 size={12} /> {step === 4 ? 'Compartilhado!' : 'Compartilhar'}
              </m.span>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

const scenarios = [
  {
    situation: 'O bolo estragou! O que você faz?',
    options: ['Improviso uma torre de brigadeiros', 'Compro um bolo na padaria'],
    picked: 0,
    consequences: [
      'A torre virou trend no TikTok e ninguém nem sentiu falta do bolo! 🍫✨',
      'O padrinho comeu a base da torre antes das fotos. 😂',
      'A confeiteira pediu a receita da sua gambiarra gourmet!',
    ],
  },
  {
    situation: 'O DJ errou a música da sua entrada! E agora?',
    options: ['Entro dançando mesmo assim', 'Faço sinal discreto pro padrinho'],
    picked: 1,
    consequences: [
      'O padrinho entendeu errado e começou a cantar à capella no microfone! 🎤',
      'Ele trocou a música… pra abertura de novela das 8. 💃',
      'Virou o momento mais aplaudido da cerimônia inteira!',
    ],
  },
]
// passos: 0 situação · 1 cursor escolhe ação · 2 revela consequência cômica
const CARD_STEPS = [2000, 1200, 3200]

function CardsDemo() {
  const { ref, step } = useLoop(CARD_STEPS)
  const [round, setRound] = useState(0)
  useEffect(() => { if (step === 0) setRound(r => r + 1) }, [step])
  const sc = scenarios[round % scenarios.length]
  const consequence = sc.consequences[Math.floor(round / scenarios.length) % sc.consequences.length]

  return (
    <div ref={ref} className="relative mx-auto flex min-h-[21rem] w-full max-w-xs flex-col justify-between gap-3">
      {/* Carta da situação */}
      <m.div
        key={`sit-${round}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl bg-wine px-4 py-3.5 text-center text-cream shadow-md"
      >
        <span className="text-[0.58rem] uppercase tracking-[0.25em] text-rose">Situação</span>
        <p className="mt-1 font-serif text-lg italic leading-snug">{sc.situation}</p>
      </m.div>

      {/* Duas opções de ação + cursor */}
      <div className="relative flex flex-col gap-2">
        {sc.options.map((opt, idx) => {
          const isPicked = step >= 1 && idx === sc.picked
          return (
            <m.div
              key={opt}
              animate={{
                scale: step === 1 && isPicked ? 0.96 : 1,
                opacity: step >= 1 && !isPicked ? 0.45 : 1,
              }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className={`rounded-xl border px-3.5 py-2.5 text-left text-xs leading-snug shadow-sm transition-colors ${
                isPicked ? 'border-wine bg-blush/80 font-medium text-wine' : 'border-gold/30 bg-white text-cocoa'
              }`}
            >
              <span className="mr-1.5 font-serif italic text-gold">{idx === 0 ? 'A)' : 'B)'}</span>
              {opt}
            </m.div>
          )
        })}

        <m.div
          className="absolute right-4 z-20 text-wine drop-shadow"
          animate={
            step === 1
              ? { top: sc.picked === 0 ? 18 : 64, opacity: 1, scale: 0.9 }
              : { top: 4, opacity: 0, scale: 1 }
          }
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <MousePointer2 size={18} className="fill-white" />
        </m.div>
      </div>

      {/* Consequência aleatória cômica */}
      <div className="min-h-[6.5rem]">
        <AnimatePresence mode="wait">
          {step >= 2 ? (
            <m.div
              key={`cons-${round}`}
              initial={{ opacity: 0, y: 12, rotate: -2, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="rounded-xl border border-gold/40 bg-white px-4 py-3 text-center shadow-md"
            >
              <span className="text-[0.58rem] font-medium uppercase tracking-[0.22em] text-gold">Consequência aleatória</span>
              <p className="mt-1 font-serif text-[0.95rem] italic leading-snug text-wine">{consequence}</p>
            </m.div>
          ) : (
            <p className="pt-4 text-center font-hand text-2xl text-cocoa/70">
              {step === 1 ? 'Escolhendo a ação...' : 'Qual ação você escolheria?'}
            </p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

const badges = [
  { icon: Trophy, label: 'Vestido escolhido' },
  { icon: Award, label: '100 dias para o SIM' },
  { icon: Swords, label: 'Desafio entre noivas' },
]
// passos: 0 foto revela · 1 moldura · 2 contagem · 3-5 conquistas · 6 curtidas
const FRAME_STEPS = [900, 900, 1200, 600, 600, 600, 2200]

function FrameDemo() {
  const { ref, step } = useLoop(FRAME_STEPS)
  const days = step >= 2 ? 60 : 61
  return (
    <div ref={ref} className="flex flex-col items-center gap-6">
      <m.figure className="relative w-44 bg-white p-3 pb-14 shadow-xl xl:w-48" animate={{ rotate: step >= 1 ? 2 : -3, scale: step === 0 ? 0.95 : 1 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
        <m.img src={img.friends} alt="" loading="lazy" className="aspect-square w-full object-cover" animate={{ opacity: step === 0 ? 0.2 : 1, filter: step === 0 ? 'blur(6px)' : 'blur(0px)' }} transition={{ duration: 0.8 }} />
        <m.div className="absolute inset-3 bottom-14 border-2 border-dashed border-white/90" animate={{ opacity: step >= 1 ? 1 : 0, scale: step >= 1 ? 1 : 1.1 }} />
        <figcaption className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-2 font-hand text-2xl text-wine">
          <Camera size={14} /> Faltam
          <AnimatePresence mode="popLayout"><m.span key={days} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }}>{days}</m.span></AnimatePresence>
          dias!
        </figcaption>
        <AnimatePresence>
          {step === 6 && [0, 1, 2].map(i => (
            <m.span key={i} className="absolute bottom-16 right-4 text-wine" initial={{ opacity: 0, y: 0, x: 0, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0], y: -70 - i * 15, x: (i - 1) * 18, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6, delay: i * 0.2 }}>
              <Heart size={16} className="fill-wine" />
            </m.span>
          ))}
        </AnimatePresence>
      </m.figure>
      <ul className="flex flex-wrap justify-center gap-2">
        {badges.map((b, i) => (
          <m.li key={b.label} className="flex items-center gap-2 rounded-full border border-gold/40 bg-cream px-3 py-1.5 text-[0.65rem] uppercase tracking-wider text-wine"
            animate={{ opacity: step >= 3 + i ? 1 : 0.25, scale: step === 3 + i ? [1, 1.15, 1] : 1 }} transition={{ duration: 0.45 }}>
            <b.icon size={14} /> {b.label}
          </m.li>
        ))}
      </ul>
    </div>
  )
}

type PanelVariant = 'arch' | 'double' | 'stationery'

function Panel({
  title,
  variant,
  className = '',
  delay = 0,
  children,
}: {
  title: string
  variant: PanelVariant
  className?: string
  delay?: number
  children: React.ReactNode
}) {
  const shape =
    variant === 'arch'
      ? 'rounded-t-[3.5rem] rounded-b-[1.5rem] sm:rounded-t-[4.5rem] sm:rounded-b-[2rem]'
      : variant === 'double'
        ? 'rounded-[1.75rem] sm:rounded-[2rem]'
        : 'rounded-[1.5rem] sm:rounded-[1.75rem]'

  return (
    <Reveal
      delay={delay}
      className={`relative overflow-hidden border border-gold/35 bg-white p-6 shadow-[0_24px_55px_-20px_rgba(94,74,68,0.28),0_6px_18px_-6px_rgba(126,42,53,0.1)] xsm:p-7 dxs:p-6 xl:p-8 ${shape} ${className}`}
    >
      {/* Detalhe exclusivo de cada card */}
      {variant === 'arch' && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-blush/35 to-transparent" aria-hidden />
          <div className="pointer-events-none absolute inset-2.5 rounded-t-[3rem] rounded-b-[1.1rem] border border-dashed border-gold/30 sm:rounded-t-[3.8rem] sm:rounded-b-[1.5rem]" aria-hidden />
          <img src="/images/floral-left.jpg" alt="" aria-hidden loading="lazy" className="florals absolute -bottom-5 -left-6 w-32 opacity-90 sm:w-36" />
          <img src="/images/floral-sprig.jpg" alt="" aria-hidden loading="lazy" className="florals absolute -right-2 top-3 w-20 rotate-12 opacity-85" />
        </>
      )}

      {variant === 'double' && (
        <>
          <div className="pointer-events-none absolute inset-3 rounded-[1.2rem] border border-gold/35 sm:rounded-[1.4rem]" aria-hidden />
          <span className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 bg-white px-2 font-serif text-xs text-gold" aria-hidden>✦</span>
          <img src="/images/floral-sprig.jpg" alt="" aria-hidden loading="lazy" className="florals absolute -left-3 top-2 w-24 -rotate-12 opacity-90" />
          <img src="/images/floral-right.jpg" alt="" aria-hidden loading="lazy" className="florals absolute -bottom-5 -right-6 w-32 opacity-90 sm:w-36" />
        </>
      )}

      {variant === 'stationery' && (
        <>
          <div className="pointer-events-none absolute inset-x-8 top-0 h-1 rounded-b-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden />
          <div className="pointer-events-none absolute inset-x-8 bottom-0 h-1 rounded-t-full bg-gradient-to-r from-transparent via-rose/80 to-transparent" aria-hidden />
          <span className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-gold/50" aria-hidden />
          <span className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-gold/50" aria-hidden />
          <span className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-gold/50" aria-hidden />
          <span className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-gold/50" aria-hidden />
          <img src="/images/floral-right.jpg" alt="" aria-hidden loading="lazy" className="florals absolute -top-6 -right-8 w-28 rotate-180 opacity-85" />
          <img src="/images/floral-left.jpg" alt="" aria-hidden loading="lazy" className="florals absolute -bottom-5 -left-6 w-32 opacity-90 sm:w-36" />
        </>
      )}

      <div className="relative z-10 mb-6 flex items-center justify-center gap-2">
        <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-wine" />
        <p className="kicker whitespace-nowrap text-[0.62rem] tracking-[0.22em] xl:text-xs xl:tracking-[0.35em]">{title}</p>
      </div>
      <div className="pointer-events-none relative z-10 select-none" aria-hidden>{children}</div>
    </Reveal>
  )
}

export function Gamification() {
  return (
    <section id="desafios" className="relative overflow-hidden bg-cream py-20 md:py-28 xl:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionTitle kicker="Desafios & brincadeiras" script="em cada etapa">Porque essa jornada merece ser celebrada em cada etapa.</SectionTitle>
          <p className="mt-6 text-[1.05rem]">Descubra, participe, compartilhe e transforme pequenos momentos em grandes memórias.</p>
          <p className="sr-only">Demonstrações animadas: roleta de perguntas com respostas divertidas, cartas de ação e consequência, molduras para fotografias e conquistas.</p>
        </Reveal>
        <LazyMotion features={domAnimation} strict>
          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 dxs:grid-cols-3 dxs:gap-5 xl:gap-7">
            <Panel title="Roleta do SIM" variant="arch"><WheelDemo /></Panel>
            <Panel title="Ação ou consequência" variant="double" delay={120}><CardsDemo /></Panel>
            <Panel title="Molduras & conquistas" variant="stationery" className="md:col-span-2 dxs:col-span-1" delay={240}><FrameDemo /></Panel>
          </div>
        </LazyMotion>
        <p className="mt-6 text-center text-xs text-cocoa/60">Prévia ilustrativa das experiências da plataforma.</p>
      </div>
    </section>
  )
}
