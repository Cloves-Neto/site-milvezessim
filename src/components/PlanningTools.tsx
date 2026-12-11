import { useState } from 'react'
import {
  ArrowRight,
  Calculator,
  CalendarClock,
  CalendarHeart,
  Check,
  CheckSquare,
  FileSpreadsheet,
  Printer,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { APP_URL } from '../data/content'
import { Button, Reveal, SectionHeader } from './ui'

type ToolId = 'countdown' | 'checklist' | 'budget' | 'quotes' | 'dayc' | 'calculator'

const TOOLS: {
  id: ToolId
  label: string
  short: string
  description: string
  icon: LucideIcon
}[] = [
  {
    id: 'countdown',
    label: 'Contagem regressiva',
    short: 'Acompanhe quanto falta para o grande dia.',
    description:
      'Veja anos, meses e dias até o altar com a foto do casal e gere molduras prontas para os Stories em estilos personalizáveis.',
    icon: CalendarHeart,
  },
  {
    id: 'checklist',
    label: 'Checklist inteligente',
    short: 'Organize tarefas, prazos e prioridades.',
    description:
      'Divida suas pendências por período até o casamento, marque prioridades entre indispensável e opcional e acompanhe seu progresso.',
    icon: CheckSquare,
  },
  {
    id: 'budget',
    label: 'Controle financeiro',
    short: 'Acompanhe gastos, contratos e orçamento disponível.',
    description:
      'Defina seu teto de gastos privado, registre contratos fechados e visualize com clareza quanto já foi investido e quanto resta.',
    icon: Wallet,
  },
  {
    id: 'quotes',
    label: 'Orçamentos coletivos',
    short: 'Compare referências de preços compartilhadas por outras noivas.',
    description:
      'Consulte valores de referência por estado, cidade e porte da festa para negociar fornecedores com mais segurança.',
    icon: FileSpreadsheet,
  },
  {
    id: 'dayc',
    label: 'Cronograma do Dia C',
    short: 'Organize os acontecimentos do casamento.',
    description:
      'Monte o roteiro minuto a minuto do grande dia com horários e responsáveis, pronto para exportar em PDF.',
    icon: CalendarClock,
  },
  {
    id: 'calculator',
    label: 'Calculadoras',
    short: 'Estime quantidades de bebidas, doces e alimentação.',
    description:
      'Informe o número de convidados e obtenha estimativas práticas de bebidas, docinhos, bem-casados e buffet em segundos.',
    icon: Calculator,
  },
]

export function PlanningTools() {
  const [active, setActive] = useState<ToolId>('countdown')
  const [storyStyle, setStoryStyle] = useState<'flip' | 'focus' | 'calendar'>('flip')
  const [checkedIds, setCheckedIds] = useState<number[]>([0, 1])
  const [guests, setGuests] = useState(120)

  const currentTool = TOOLS.find((t) => t.id === active) ?? TOOLS[0]

  const sampleTasks = [
    { title: 'Definir orçamento total e lista inicial', period: '12+ meses', priority: 'Indispensável' },
    { title: 'Reservar espaço da cerimônia e recepção', period: '12+ meses', priority: 'Indispensável' },
    { title: 'Contratar fotografia, vídeo e buffet', period: '6 a 12 meses', priority: 'Indispensável' },
    { title: 'Escolher lembrancinhas personalizadas', period: '3 a 6 meses', priority: 'Opcional' },
  ]

  function toggleTask(idx: number) {
    setCheckedIds((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]))
  }

  return (
    <section id="ferramentas" className="bg-champagne/45 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <Reveal>
          <SectionHeader
            kicker="Planejamento integrado"
            title="Ferramentas que facilitam a jornada sem tirar a magia dos preparativos."
            description="Toque em cada ferramenta abaixo para visualizar como o Mil Vezes Sim organiza o seu casamento no dia a dia."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Left selector list (horizontal pills on mobile, vertical editorial tabs on desktop) */}
          <div className="lg:col-span-5">
            <div
              className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
              role="tablist"
              aria-label="Ferramentas de planejamento"
            >
              {TOOLS.map((tool) => {
                const Icon = tool.icon
                const isActive = active === tool.id
                return (
                  <button
                    key={tool.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(tool.id)}
                    className={`pressable flex shrink-0 items-start gap-3 rounded-2xl border px-4 py-3 text-left transition-colors lg:w-full lg:p-4 ${
                      isActive
                        ? 'border-wine/35 bg-cream shadow-[0_14px_34px_-22px_rgba(78,28,35,0.38)]'
                        : 'border-transparent bg-cream/45 hover:bg-cream/80'
                    }`}
                  >
                    <span
                      className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors ${
                        isActive ? 'bg-wine text-cream' : 'bg-champagne text-olive'
                      }`}
                    >
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-serif text-lg font-semibold leading-tight text-wine-deep lg:text-xl">
                        {tool.label}
                      </p>
                      <p className="mt-0.5 hidden text-xs leading-relaxed text-muted lg:block">
                        {tool.short}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right live visual stage */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-[2rem] border border-champagne bg-cream p-5 shadow-[0_24px_60px_-30px_rgba(78,28,35,0.28)] sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-champagne pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-olive">
                      Demonstração interativa
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-wine-deep sm:text-3xl">
                      {currentTool.label}
                    </h3>
                  </div>
                  <span className="rounded-full bg-blush px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-wine">
                    Disponível no app
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-cocoa sm:text-base">
                  {currentTool.description}
                </p>

                {/* Interactive tool preview canvas */}
                <div className="mt-6 rounded-3xl border border-champagne bg-champagne/35 p-4 sm:p-6">
                  {active === 'countdown' && (
                    <div className="grid items-center gap-5 sm:grid-cols-2">
                      <div className="rounded-2xl border border-rose/70 bg-cream p-4 text-center">
                        <p className="font-hand text-3xl text-wine">Ana &amp; Lucas</p>
                        <p className="text-xs text-muted">18 de Setembro · Exemplo</p>
                        <div className="mt-4 grid grid-cols-3 gap-2">
                          {[
                            { v: '00', l: 'Anos' },
                            { v: '08', l: 'Meses' },
                            { v: '14', l: 'Dias' },
                          ].map((b) => (
                            <div key={b.l} className="rounded-xl bg-champagne/75 py-2.5">
                              <p className="font-serif text-2xl font-semibold tabular-nums text-wine-deep">
                                {b.v}
                              </p>
                              <p className="text-[9px] font-semibold uppercase tracking-wider text-muted">
                                {b.l}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive">
                          Prévia para Stories ({storyStyle})
                        </p>
                        {storyStyle === 'flip' && (
                          <div className="rounded-2xl bg-wine-deep p-4 text-center text-cream">
                            <p className="text-[10px] uppercase tracking-[0.22em] text-rose">
                              Ana &amp; Lucas
                            </p>
                            <p className="mt-1 font-mono text-2xl font-bold tracking-widest tabular-nums">
                              00 : 08 : 14
                            </p>
                          </div>
                        )}
                        {storyStyle === 'focus' && (
                          <div className="space-y-2">
                            <div className="rounded-full bg-cream px-4 py-2 text-center text-xs text-cocoa shadow-sm">
                              Modo Noiva ativado
                            </div>
                            <div className="rounded-full bg-wine px-4 py-2 text-center text-xs font-semibold text-cream">
                              Ana &amp; Lucas · 08m 14d
                            </div>
                          </div>
                        )}
                        {storyStyle === 'calendar' && (
                          <div className="rounded-2xl bg-wine p-4 text-center text-cream">
                            <p className="font-serif text-lg font-semibold">Já marcou na agenda?</p>
                            <p className="mt-0.5 text-xs text-rose">Setembro · Dia 18</p>
                          </div>
                        )}
                        <div className="grid grid-cols-3 gap-1.5">
                          {(['flip', 'focus', 'calendar'] as const).map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => setStoryStyle(st)}
                              className={`pressable rounded-xl py-1.5 text-[10px] font-semibold uppercase tracking-wider ${
                                storyStyle === st
                                  ? 'bg-wine text-cream'
                                  : 'border border-champagne bg-cream text-wine-deep'
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {active === 'checklist' && (
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-wine-deep">Progresso das etapas</span>
                        <span className="font-semibold tabular-nums text-olive">
                          {Math.round((checkedIds.length / sampleTasks.length) * 100)}% concluído
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-cream">
                        <div
                          className="h-full rounded-full bg-olive transition-[width] duration-300"
                          style={{ width: `${(checkedIds.length / sampleTasks.length) * 100}%` }}
                        />
                      </div>
                      <ul className="mt-4 space-y-2">
                        {sampleTasks.map((task, idx) => {
                          const done = checkedIds.includes(idx)
                          return (
                            <li key={task.title}>
                              <button
                                type="button"
                                onClick={() => toggleTask(idx)}
                                className="pressable flex w-full items-center justify-between gap-3 rounded-2xl border border-champagne bg-cream px-3.5 py-2.5 text-left"
                              >
                                <span className="flex items-center gap-2.5 text-xs sm:text-sm text-cocoa">
                                  <span
                                    className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${
                                      done
                                        ? 'border-olive bg-olive text-cream'
                                        : 'border-cocoa/30 bg-cream'
                                    }`}
                                  >
                                    {done && <Check size={10} />}
                                  </span>
                                  <span className={done ? 'line-through opacity-60' : ''}>
                                    {task.title}
                                  </span>
                                </span>
                                <span className="hidden shrink-0 rounded-full bg-champagne px-2.5 py-0.5 text-[10px] font-medium text-muted sm:inline-block">
                                  {task.period}
                                </span>
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )}

                  {active === 'budget' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-2.5 text-center sm:gap-4">
                        <div className="rounded-2xl bg-cream p-3 sm:p-4">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                            Teto privado
                          </p>
                          <p className="mt-1 font-serif text-xl font-semibold tabular-nums text-wine-deep sm:text-2xl">
                            R$ 65.000
                          </p>
                        </div>
                        <div className="rounded-2xl bg-cream p-3 sm:p-4">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                            Contratado
                          </p>
                          <p className="mt-1 font-serif text-xl font-semibold tabular-nums text-wine sm:text-2xl">
                            R$ 40.300
                          </p>
                        </div>
                        <div className="rounded-2xl bg-cream p-3 sm:p-4">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                            Disponível
                          </p>
                          <p className="mt-1 font-serif text-xl font-semibold tabular-nums text-olive sm:text-2xl">
                            R$ 24.700
                          </p>
                        </div>
                      </div>
                      <div className="rounded-2xl bg-cream p-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-cocoa">Espaço + Buffet + Fotografia</span>
                          <span className="font-semibold tabular-nums text-wine">62% utilizado</span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-champagne">
                          <div className="h-full w-[62%] rounded-full bg-wine" />
                        </div>
                      </div>
                    </div>
                  )}

                  {active === 'quotes' && (
                    <div className="space-y-2.5">
                      {[
                        { cat: 'Buffet completo', city: 'São Paulo · SP', guests: '150 convidados', ref: 'Referência compartilhada' },
                        { cat: 'Fotografia & Filme', city: 'Belo Horizonte · MG', guests: '100 convidados', ref: 'Referência compartilhada' },
                        { cat: 'Decoração floral', city: 'Curitiba · PR', guests: '120 convidados', ref: 'Referência compartilhada' },
                      ].map((row) => (
                        <div
                          key={row.cat}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-cream px-4 py-3 text-xs sm:text-sm"
                        >
                          <div>
                            <p className="font-semibold text-wine-deep">{row.cat}</p>
                            <p className="text-xs text-muted">
                              {row.city} · {row.guests}
                            </p>
                          </div>
                          <span className="rounded-full bg-olive/12 px-3 py-1 text-[11px] font-semibold text-olive">
                            {row.ref}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {active === 'dayc' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-wine-deep">
                          Roteiro ilustrativo do grande dia
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-[10px] font-semibold text-olive">
                          <Printer size={12} /> Exporta em PDF
                        </span>
                      </div>
                      <ol className="space-y-2">
                        {[
                          { time: '14:00', step: 'Making of da noiva e fotos com madrinhas' },
                          { time: '16:30', step: 'Início da cerimônia ao pôr do sol' },
                          { time: '18:00', step: 'Coquetel de boas-vindas e fotos do casal' },
                          { time: '20:30', step: 'Jantar, brindes e abertura da pista' },
                        ].map((item) => (
                          <li
                            key={item.time}
                            className="flex items-center gap-3 rounded-xl bg-cream px-3.5 py-2.5 text-xs sm:text-sm"
                          >
                            <span className="font-mono text-xs font-semibold tabular-nums text-wine">
                              {item.time}
                            </span>
                            <span className="text-cocoa">{item.step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {active === 'calculator' && (
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-xs sm:text-sm">
                          <label htmlFor="calc-guests" className="font-semibold text-wine-deep">
                            Número de convidados
                          </label>
                          <span className="font-serif text-2xl font-semibold tabular-nums text-wine">
                            {guests} pessoas
                          </span>
                        </div>
                        <input
                          id="calc-guests"
                          type="range"
                          min={40}
                          max={300}
                          step={10}
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="mt-2 w-full accent-wine"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-2.5 text-center">
                        <div className="rounded-2xl bg-cream p-3">
                          <p className="font-serif text-2xl font-semibold tabular-nums text-wine-deep">
                            {guests * 6}
                          </p>
                          <p className="text-[11px] text-muted">Docinhos finos</p>
                        </div>
                        <div className="rounded-2xl bg-cream p-3">
                          <p className="font-serif text-2xl font-semibold tabular-nums text-wine-deep">
                            {Math.ceil(guests * 1.5)}
                          </p>
                          <p className="text-[11px] text-muted">Bem-casados</p>
                        </div>
                        <div className="rounded-2xl bg-cream p-3">
                          <p className="font-serif text-2xl font-semibold tabular-nums text-wine-deep">
                            {Math.ceil(guests / 2)}
                          </p>
                          <p className="text-[11px] text-muted">Espumantes (garrafas)</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-champagne pt-5">
                <p className="text-xs text-muted">
                  Todas as ferramentas são integradas ao seu perfil no aplicativo.
                </p>
                <Button href={APP_URL}>
                  Comece sua jornada <ArrowRight size={14} aria-hidden />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
