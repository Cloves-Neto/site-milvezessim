import { useState } from 'react'
import {
  ArrowRight,
  CalendarHeart,
  Check,
  Compass,
  Heart,
  Home,
  LayoutGrid,
  MessageCircle,
  User,
} from 'lucide-react'
import { APP_URL, img } from '../data/content'
import { Button, Reveal, SectionHeader } from './ui'

type ScreenId = 'feed' | 'perfil' | 'checklist' | 'ferramentas' | 'cronometro' | 'comunidade'

const SCREENS: { id: ScreenId; label: string; caption: string }[] = [
  { id: 'feed', label: 'Feed', caption: 'Publicações, fotos, curtidas e comentários em ritmo editorial.' },
  { id: 'perfil', label: 'Perfil', caption: 'Seu espaço com contagem regressiva, publicações e estilo do casamento.' },
  { id: 'checklist', label: 'Checklist', caption: 'Tarefas organizadas por período com progresso em tempo real.' },
  { id: 'ferramentas', label: 'Ferramentas', caption: 'Hub único para financeiro, orçamentos coletivos, Dia C e calculadoras.' },
  { id: 'cronometro', label: 'Cronômetro', caption: 'Contagem regressiva do casal com exportação para Stories.' },
  { id: 'comunidade', label: 'Comunidade', caption: 'Mural & Dicas, Confessionário anônimo, Fechei! e Desapega.' },
]

function PhoneShell({
  children,
  activeNav,
  elevated = false,
}: {
  children: React.ReactNode
  activeNav: 'inicio' | 'comunidade' | 'ferramentas' | 'perfil'
  elevated?: boolean
}) {
  return (
    <div
      className={`flex w-full flex-col overflow-hidden rounded-[2.4rem] border-[6px] border-wine-deep bg-cream p-2 ${
        elevated
          ? 'shadow-[0_34px_80px_-24px_rgba(78,28,35,0.48)]'
          : 'shadow-[0_22px_50px_-24px_rgba(78,28,35,0.28)]'
      }`}
    >
      <div className="mx-auto mb-1.5 h-1 w-12 rounded-full bg-cocoa/20" />
      <div className="flex h-[390px] flex-col justify-between overflow-hidden rounded-[1.8rem] border border-champagne bg-cream">
        {/* Top app bar */}
        <div className="flex items-center justify-between border-b border-champagne px-3.5 py-2.5">
          <span className="font-serif text-sm font-semibold text-wine-deep">
            Mil Vezes <span className="font-hand text-base font-normal text-wine">Sim!</span>
          </span>
          <span className="text-[9px] font-semibold uppercase tracking-widest text-muted">
            Demo
          </span>
        </div>

        {/* Screen body */}
        <div className="flex-1 overflow-hidden p-3">{children}</div>

        {/* Bottom 4-tab navigation matching app-milvezessim */}
        <div className="grid grid-cols-4 border-t border-champagne bg-cream px-1 py-2 text-[9px] font-medium text-muted">
          {(
            [
              { id: 'inicio', label: 'Início', icon: Home },
              { id: 'comunidade', label: 'Comunidade', icon: Compass },
              { id: 'ferramentas', label: 'Ferramentas', icon: LayoutGrid },
              { id: 'perfil', label: 'Perfil', icon: User },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <span
              key={id}
              className={`flex flex-col items-center gap-0.5 ${
                activeNav === id ? 'font-semibold text-wine' : ''
              }`}
            >
              <Icon size={13} />
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function AppVisualShowcase() {
  const [selected, setSelected] = useState<ScreenId>('feed')
  const current = SCREENS.find((s) => s.id === selected) ?? SCREENS[0]

  return (
    <section id="aplicativo" className="overflow-hidden bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <Reveal>
          <SectionHeader
            kicker="O produto em funcionamento"
            title="Um aplicativo pensado nos detalhes, do primeiro sim ao Dia C."
            description="Navegue pelas telas principais e veja como comunidade, perfil e ferramentas convivem em uma interface leve e coerente."
            align="center"
          />
        </Reveal>

        {/* Screen Selector Pills */}
        <div className="mt-8 flex justify-center">
          <div
            className="no-scrollbar flex max-w-full gap-2 overflow-x-auto rounded-full border border-champagne bg-champagne/40 p-1.5"
            role="tablist"
            aria-label="Telas do aplicativo"
          >
            {SCREENS.map((s) => {
              const active = selected === s.id
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(s.id)}
                  className={`pressable shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active ? 'bg-wine text-cream' : 'text-cocoa hover:text-wine-deep'
                  }`}
                >
                  {s.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Multi-phone depth composition */}
        <div className="relative mt-12 grid items-center gap-6 lg:grid-cols-[1fr_20rem_1fr] lg:gap-8">
          {/* Left flanking phone (desktop) — Cronômetro */}
          <div className="hidden justify-end lg:flex">
            <div className="w-[16.5rem] -rotate-3 opacity-85 transition-transform duration-300 hover:rotate-0 hover:opacity-100">
              <PhoneShell activeNav="perfil">
                <div className="flex h-full flex-col justify-between">
                  <div className="rounded-2xl bg-champagne/65 p-3 text-center">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-olive">
                      Cronômetro
                    </p>
                    <p className="mt-1 font-hand text-2xl text-wine">Ana &amp; Lucas</p>
                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      {['00a', '08m', '14d'].map((v) => (
                        <span
                          key={v}
                          className="rounded-lg bg-cream py-1.5 font-serif text-base font-semibold tabular-nums text-wine-deep"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                  <img
                    src={img.couple}
                    alt="Prévia do casal no perfil"
                    width={240}
                    height={160}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                </div>
              </PhoneShell>
            </div>
          </div>

          {/* Center protagonist phone (changes live with selected tab) */}
          <div className="mx-auto w-full max-w-[19.5rem]">
            <PhoneShell
              elevated
              activeNav={
                selected === 'feed'
                  ? 'inicio'
                  : selected === 'comunidade'
                    ? 'comunidade'
                    : selected === 'perfil' || selected === 'cronometro'
                      ? 'perfil'
                      : 'ferramentas'
              }
            >
              {selected === 'feed' && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-blush font-serif text-xs font-semibold text-wine">
                      C
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold text-wine-deep">@clara.noiva</p>
                      <p className="text-[9px] text-muted">Vestido · há 2h</p>
                    </div>
                  </div>
                  <img
                    src={img.dress}
                    alt="Tela do feed no aplicativo"
                    width={300}
                    height={210}
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                  <p className="text-[11px] leading-snug text-cocoa">
                    Primeira prova concluída com o coração cheio!
                  </p>
                  <div className="flex items-center gap-3 text-[11px] text-wine">
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <Heart size={12} className="fill-wine" /> 128
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <MessageCircle size={12} /> 34
                    </span>
                  </div>
                </div>
              )}

              {selected === 'perfil' && (
                <div className="space-y-3 text-center">
                  <img
                    src={img.laugh}
                    alt="Foto de perfil de exemplo"
                    width={96}
                    height={96}
                    className="mx-auto h-16 w-16 rounded-full border-2 border-rose object-cover"
                  />
                  <div>
                    <p className="font-serif text-lg font-semibold text-wine-deep">Clara Mendes</p>
                    <p className="text-[10px] text-muted">@clara.noiva · Casamento ao ar livre</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="rounded-xl bg-champagne/65 py-2">
                      <p className="font-serif text-base font-semibold text-wine">124 dias</p>
                      <p className="text-muted">Contagem</p>
                    </div>
                    <div className="rounded-xl bg-champagne/65 py-2">
                      <p className="font-serif text-base font-semibold text-olive">Noiva Zen</p>
                      <p className="text-muted">Termômetro</p>
                    </div>
                  </div>
                </div>
              )}

              {selected === 'checklist' && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="font-serif text-base font-semibold text-wine-deep">Checklist</p>
                    <span className="text-[11px] font-semibold text-olive">75%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-champagne">
                    <div className="h-full w-3/4 rounded-full bg-olive" />
                  </div>
                  {[
                    { t: 'Reservar espaço da cerimônia', d: true },
                    { t: 'Fechar fotografia e vídeo', d: true },
                    { t: 'Primeira prova do vestido', d: true },
                    { t: 'Confirmar lista final (RSVP)', d: false },
                  ].map((item) => (
                    <div
                      key={item.t}
                      className="flex items-center gap-2 rounded-xl bg-champagne/45 px-2.5 py-2 text-[11px] text-cocoa"
                    >
                      <span
                        className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${
                          item.d ? 'border-olive bg-olive text-cream' : 'border-cocoa/30 bg-cream'
                        }`}
                      >
                        {item.d && <Check size={9} />}
                      </span>
                      <span className={item.d ? 'line-through opacity-60' : ''}>{item.t}</span>
                    </div>
                  ))}
                </div>
              )}

              {selected === 'ferramentas' && (
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Checklist',
                    'Financeiro',
                    'Orçamentos',
                    'Dia C (PDF)',
                    'Calculadora',
                    'Estúdio Noiva',
                  ].map((t) => (
                    <div
                      key={t}
                      className="rounded-xl border border-champagne bg-champagne/45 p-3 text-left"
                    >
                      <p className="font-serif text-sm font-semibold text-wine-deep">{t}</p>
                      <p className="mt-0.5 text-[9px] text-olive">Ativo</p>
                    </div>
                  ))}
                </div>
              )}

              {selected === 'cronometro' && (
                <div className="flex h-full flex-col justify-center text-center">
                  <CalendarHeart size={20} className="mx-auto text-olive" />
                  <p className="mt-2 font-hand text-3xl text-wine">Ana &amp; Lucas</p>
                  <p className="text-[10px] text-muted">18 de Setembro</p>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[
                      { v: '00', l: 'Anos' },
                      { v: '08', l: 'Meses' },
                      { v: '14', l: 'Dias' },
                    ].map((b) => (
                      <div key={b.l} className="rounded-xl bg-champagne/75 py-2.5">
                        <p className="font-serif text-xl font-semibold tabular-nums text-wine-deep">
                          {b.v}
                        </p>
                        <p className="text-[8px] uppercase text-muted">{b.l}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selected === 'comunidade' && (
                <div className="space-y-2.5">
                  <div className="flex gap-1.5 text-[9px] font-semibold">
                    <span className="rounded-md bg-wine-deep px-2 py-1 text-cream">Mural</span>
                    <span className="rounded-md bg-champagne px-2 py-1 text-cocoa">Confessionário</span>
                    <span className="rounded-md bg-champagne px-2 py-1 text-cocoa">Fechei!</span>
                  </div>
                  <div className="rounded-xl bg-blush/55 p-3">
                    <p className="text-[10px] font-semibold text-wine">Mural Fechei!</p>
                    <p className="mt-1 font-serif text-base text-wine-deep">
                      Fechamos o espaço dos nossos sonhos!
                    </p>
                  </div>
                  <div className="rounded-xl bg-champagne/55 p-3">
                    <p className="text-[10px] font-semibold text-olive">Confessionário · Anônimo</p>
                    <p className="mt-1 text-[11px] leading-snug text-cocoa">
                      Alguém mais ficou nervosa na hora de cortar a lista de convidados?
                    </p>
                  </div>
                </div>
              )}
            </PhoneShell>
          </div>

          {/* Right flanking phone (desktop) — Ferramentas */}
          <div className="hidden justify-start lg:flex">
            <div className="w-[16.5rem] rotate-3 opacity-85 transition-transform duration-300 hover:rotate-0 hover:opacity-100">
              <PhoneShell activeNav="ferramentas">
                <div className="space-y-2.5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-olive">
                    Planejamento
                  </p>
                  <p className="font-serif text-lg font-semibold text-wine-deep">
                    Ferramentas da Noiva
                  </p>
                  <div className="space-y-1.5">
                    {['Controle Financeiro', 'Orçamentos Coletivos', 'Cronograma do Dia C'].map(
                      (item) => (
                        <div
                          key={item}
                          className="rounded-xl border border-champagne bg-champagne/40 px-3 py-2 text-[11px] font-medium text-wine-deep"
                        >
                          {item}
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </PhoneShell>
            </div>
          </div>
        </div>

        {/* Caption & CTA */}
        <div className="mt-8 text-center">
          <p className="mx-auto max-w-xl text-sm text-cocoa">{current.caption}</p>
          <div className="mt-6">
            <Button href={APP_URL}>
              Explorar o aplicativo <ArrowRight size={14} aria-hidden />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
