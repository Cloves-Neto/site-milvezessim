import { useState } from 'react'
import { ArrowRight, Heart, MessageCircle, Sparkles, Trophy } from 'lucide-react'
import { Button, Reveal, SectionTitle } from './ui'

const APP_URL = 'https://app.milvezessim.tech'

const ROULETTE_ANSWERS = [
  'Claro que sim!',
  'SIM!',
  'Que pergunta hein!? Sim.',
  'Por favor né? Não!',
  'Claro que não!',
  'Você nem deveria perguntar isso',
]

function PhoneFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="mx-auto w-full max-w-[19.5rem] rounded-[2.6rem] border-[6px] border-wine/90 bg-cream p-2 shadow-[0_28px_60px_-24px_rgba(75,34,42,0.45)]">
      <div className="mx-auto mb-2 flex items-center justify-center gap-2">
        <span className="h-1.5 w-14 rounded-full bg-wine/25" />
      </div>
      <div className="overflow-hidden rounded-[2rem] border border-rose/60 bg-cream">
        {children}
      </div>
      <p className="mt-2 text-center font-serif text-[0.65rem] uppercase tracking-[0.25em] text-cocoa/70">
        {label}
      </p>
    </div>
  )
}

export function AppShowcase() {
  // Interactive state 1: Bride avatar toggle in Garden
  const [bride, setBride] = useState<'branca' | 'negra'>('branca')

  // Interactive state 2: Countdown Story style preview
  const [storyStyle, setStoryStyle] = useState<'flip' | 'focus' | 'calendar'>('flip')

  // Interactive state 3: Live spinnable Roleta
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [wheelResult, setWheelResult] = useState<string>('Claro que sim!')

  // Interactive state 4: Feed & Mural like toggle
  const [liked, setLiked] = useState(false)

  // Interactive state 5: Playable Game dilemma
  const [gameChoice, setGameChoice] = useState<'A' | 'B' | null>(null)

  function spinDemoWheel() {
    if (spinning) return
    setSpinning(true)
    const nextIdx = Math.floor(Math.random() * ROULETTE_ANSWERS.length)
    setRotation((r) => r + 1080 + nextIdx * 60)
    window.setTimeout(() => {
      setSpinning(false)
      setWheelResult(ROULETTE_ANSWERS[nextIdx])
    }, 1800)
  }

  return (
    <section id="app" className="paper relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Reveal>
          <SectionTitle kicker="Por dentro do app real" script="toque e teste agora mesmo">
            Conheça o App Mil Vezes Sim
          </SectionTitle>
        </Reveal>

        <div className="mt-16 space-y-20 md:space-y-28">
          {/* 1. JARDIM DA NOIVA */}
          <Reveal>
            <div className="grid items-center gap-10 md:grid-cols-2">
              <PhoneFrame label="Jardim da Noiva · Interativo">
                <div className="relative flex h-[430px] flex-col justify-between overflow-hidden p-4">
                  <img
                    src="/app-preview/bg-jardim.jpg"
                    alt="Jardim Mil Vezes Sim"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cream/75 via-transparent to-cream/90" />

                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="font-serif text-[10px] uppercase tracking-[0.25em] text-wine">
                        Bem-vinda ao
                      </p>
                      <p className="font-serif text-lg font-bold text-wine">Mil Vezes Sim</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBride((b) => (b === 'branca' ? 'negra' : 'branca'))}
                      className="rounded-full border border-gold/60 bg-cream/90 px-3 py-1 text-[10px] font-semibold text-wine shadow-sm transition hover:bg-blush"
                    >
                      Trocar noiva ✨
                    </button>
                  </div>

                  <div className="relative z-10 flex flex-1 items-center justify-center">
                    <img
                      src={
                        bride === 'branca'
                          ? '/app-preview/noiva-branca.png'
                          : '/app-preview/noiva-negra.png'
                      }
                      alt="Avatar da noiva"
                      className="h-56 w-auto object-contain drop-shadow-[0_12px_20px_rgba(75,34,42,0.3)] transition-all duration-300"
                    />
                  </div>

                  <div className="relative z-10 grid grid-cols-2 gap-1.5 rounded-2xl border border-rose/70 bg-cream/90 p-2 text-[10px] font-semibold text-wine backdrop-blur-sm">
                    <span className="col-span-2 rounded-xl bg-wine py-1.5 text-center text-cream">
                      Feed das Noivinhas
                    </span>
                    <span className="rounded-xl bg-blush/80 py-1.5 text-center">Mural</span>
                    <span className="rounded-xl bg-blush/80 py-1.5 text-center">Cronômetro</span>
                  </div>
                </div>
              </PhoneFrame>

              <div className="text-center md:text-left">
                <p className="kicker">01 · Tela Inicial</p>
                <h3 className="mt-2 font-serif text-3xl text-wine md:text-4xl">
                  Seu jardim encantado no celular
                </h3>
                <p className="mt-4 text-sm leading-relaxed md:text-base">
                  No primeiro acesso, você escolhe seu <strong>@usuário único</strong>, seleciona a
                  sua noivinha (ou sobe sua foto estilo Instagram) e configura o cronômetro do
                  grande dia. Tudo em um PWA leve otimizado para iPhone e Android.
                </p>
                <p className="mt-3 text-xs italic text-gold">
                  Toque em &ldquo;Trocar noiva&rdquo; na tela ao lado para testar!
                </p>
                <div className="mt-6">
                  <Button href={APP_URL}>
                    Conhecer <ArrowRight size={14} aria-hidden />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 2. CRONÔMETRO + STORIES */}
          <Reveal>
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div className="order-2 text-center md:order-1 md:text-left">
                <p className="kicker">02 · Contagem Regressiva &amp; Stories</p>
                <h3 className="mt-2 font-serif text-3xl text-wine md:text-4xl">
                  Cronômetro dos Casais pronto para os Stories
                </h3>
                <p className="mt-4 text-sm leading-relaxed md:text-base">
                  Acompanhe <strong>anos, meses e dias</strong> até o altar com a foto do casal,
                  veja a contagem de outras noivinhas e gere Stories 1080×1920 nos estilos{' '}
                  <strong>Flip Sticker</strong>, <strong>iOS Focus</strong> e{' '}
                  <strong>Calendário</strong> com temas de cores e tipografias personalizáveis.
                </p>
                <div className="mt-6">
                  <Button href={APP_URL}>
                    Criar meu cronômetro <ArrowRight size={14} aria-hidden />
                  </Button>
                </div>
              </div>

              <div className="order-1 md:order-2">
                <PhoneFrame label="Cronômetro · Escolha o estilo">
                  <div className="flex h-[430px] flex-col justify-between bg-cream p-4">
                    <div className="rounded-2xl border-2 border-wine/40 bg-[#FDF9F0] p-3.5 shadow-[inset_0_0_0_3px_#FBF6EF,inset_0_0_0_4.5px_#B39A62]">
                      <p className="font-hand text-2xl text-wine">Ana &amp; Lucas</p>
                      <p className="text-[10px] text-cocoa/70">18/09/2027</p>
                      <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                        {[
                          { v: '00', l: 'ANOS' },
                          { v: '09', l: 'MESES' },
                          { v: '07', l: 'DIAS' },
                        ].map((b) => (
                          <div key={b.l} className="rounded-lg bg-blush/85 py-1.5">
                            <p className="font-serif text-lg font-bold text-wine">{b.v}</p>
                            <span className="text-[8px] font-semibold tracking-wider text-cocoa">
                              {b.l}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Story Style Preview */}
                    <div className="rounded-2xl border border-rose bg-champagne/70 p-3 text-center">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-wine">
                        Prévia do Story ({storyStyle})
                      </p>
                      {storyStyle === 'flip' && (
                        <div className="mt-2 rounded-xl bg-[#2A2225] p-3 text-cream">
                          <p className="text-[10px] uppercase tracking-wider text-blush">
                            Ana &amp; Lucas
                          </p>
                          <p className="mt-1 font-mono text-lg font-bold tracking-widest">
                            00 : 09 : 07
                          </p>
                        </div>
                      )}
                      {storyStyle === 'focus' && (
                        <div className="mt-2 space-y-1.5">
                          <div className="rounded-full bg-white/80 py-1 text-[10px] text-cocoa">
                            ☾ Não Perturbe
                          </div>
                          <div className="rounded-full bg-wine py-1.5 text-[10px] font-semibold text-cream">
                            ♥ Ana &amp; Lucas · 09m 07d
                          </div>
                        </div>
                      )}
                      {storyStyle === 'calendar' && (
                        <div className="mt-2 rounded-xl bg-wine p-3 text-cream">
                          <p className="font-serif text-sm font-bold">JÁ MARCOU NA AGENDA?</p>
                          <p className="text-[10px] text-blush">Setembro 2027 · Dia 18</p>
                        </div>
                      )}

                      <div className="mt-3 grid grid-cols-3 gap-1.5">
                        {(['flip', 'focus', 'calendar'] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setStoryStyle(st)}
                            className={`rounded-lg py-1 text-[10px] font-semibold uppercase ${
                              storyStyle === st
                                ? 'bg-wine text-cream'
                                : 'bg-cream text-wine border border-rose'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </PhoneFrame>
              </div>
            </div>
          </Reveal>

          {/* 3. ROLETA DAS DECISÕES */}
          <Reveal>
            <div className="grid items-center gap-10 md:grid-cols-2">
              <PhoneFrame label="Roleta · Toque em SPIN">
                <div className="flex h-[430px] flex-col items-center justify-between bg-cream p-4 text-center">
                  <div>
                    <p className="font-serif text-[10px] uppercase tracking-[0.25em] text-wine">
                      Roleta das Decisões
                    </p>
                    <p className="mt-1 rounded-xl border border-rose bg-champagne/70 px-3 py-1.5 text-[11px] text-cocoa">
                      &ldquo;Devo fechar o vestido dos sonhos?&rdquo;
                    </p>
                  </div>

                  <div className="relative flex items-center justify-center">
                    <div
                      className="h-44 w-44 rounded-full border-4 border-gold shadow-md transition-transform duration-[1800ms] ease-out"
                      style={{
                        transform: `rotate(${rotation}deg)`,
                        background:
                          'conic-gradient(#E8B7C2 0deg 60deg, #FBF5DC 60deg 120deg, #F2CAD3 120deg 180deg, #D2DBB5 180deg 240deg, #F3D0B8 240deg 300deg, #EBBAC5 300deg 360deg)',
                      }}
                    />
                    <button
                      type="button"
                      onClick={spinDemoWheel}
                      className="absolute flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-cream font-serif text-xs font-bold text-wine shadow active:scale-95"
                    >
                      SPIN
                    </button>
                  </div>

                  <div className="w-full rounded-2xl border border-wine/30 bg-blush/80 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-wine">
                      {spinning ? 'Girando...' : 'A roleta respondeu'}
                    </p>
                    <p className="mt-1 font-serif text-lg font-bold text-wine">{wheelResult}</p>
                  </div>
                </div>
              </PhoneFrame>

              <div className="text-center md:text-left">
                <p className="kicker">03 · Diversão</p>
                <h3 className="mt-2 font-serif text-3xl text-wine md:text-4xl">
                  Roleta das Decisões + Carta UNO
                </h3>
                <p className="mt-4 text-sm leading-relaxed md:text-base">
                  Na dúvida entre duas paletas, um fornecedor ou o penteado? Escreva sua pergunta
                  com <strong>?</strong>, gire a roleta e compartilhe o veredito nos Stories no
                  formato <strong>Roleta</strong> ou <strong>Carta UNO</strong>!
                </p>
                <div className="mt-6">
                  <Button href={APP_URL}>
                    Girar a Roleta <ArrowRight size={14} aria-hidden />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 4. FEED & MURAL DIÁRIO */}
          <Reveal>
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div className="order-2 text-center md:order-1 md:text-left">
                <p className="kicker">04 · Comunidade Real</p>
                <h3 className="mt-2 font-serif text-3xl text-wine md:text-4xl">
                  Feed estilo Instagram &amp; Mural que renova todo dia
                </h3>
                <p className="mt-4 text-sm leading-relaxed md:text-base">
                  Publique fotos, filtre por <strong>@usuário</strong> ou data, curta e comente sem
                  limites. E no <strong>Mural das Noivinhas</strong>, deixe recados, dicas e
                  desabafos do dia em cards ornamentais que se renovam diariamente.
                </p>
                <div className="mt-6">
                  <Button href={APP_URL}>
                    Explorar Feed e Mural <ArrowRight size={14} aria-hidden />
                  </Button>
                </div>
              </div>

              <div className="order-1 md:order-2">
                <PhoneFrame label="Feed & Mural · Curta o post">
                  <div className="flex h-[430px] flex-col justify-between bg-cream p-4">
                    <div className="rounded-2xl border border-rose bg-champagne/70 p-3.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-wine">@camila.noiva2028</span>
                        <span className="rounded-full bg-blush px-2 py-0.5 text-[10px] text-wine">
                          Vestido
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-cocoa">
                        Primeira prova do vestido concluída com sucesso e muitas lágrimas de
                        alegria! 💕
                      </p>
                      <div className="mt-3 flex items-center gap-4 border-t border-rose/50 pt-2 text-xs">
                        <button
                          type="button"
                          onClick={() => setLiked((l) => !l)}
                          className="flex items-center gap-1 font-semibold text-wine"
                        >
                          <Heart size={14} className={liked ? 'fill-wine text-wine' : ''} />
                          {liked ? 49 : 48}
                        </button>
                        <span className="flex items-center gap-1 text-cocoa">
                          <MessageCircle size={14} /> 19
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl border-2 border-wine/40 bg-[#F5D8DE]/90 p-3.5 shadow-[inset_0_0_0_3px_#FBF6EF,inset_0_0_0_4.5px_#B39A62]">
                      <div className="flex items-center justify-between text-[10px] font-semibold text-wine">
                        <span>@bia.casando · Hoje</span>
                        <span className="rounded-full bg-cream px-2 py-0.5">Comemoração</span>
                      </div>
                      <p className="mt-1.5 font-serif text-base font-bold text-wine">
                        Fechamos o espaço!
                      </p>
                      <p className="mt-1 text-xs text-cocoa">
                        Um passo mais perto do nosso Mil Vezes Sim ✨
                      </p>
                    </div>
                  </div>
                </PhoneFrame>
              </div>
            </div>
          </Reveal>

          {/* 5. JOGO + RANKING DIÁRIO */}
          <Reveal>
            <div className="grid items-center gap-10 md:grid-cols-2">
              <PhoneFrame label="Jogo · Teste um dilema">
                <div className="flex h-[430px] flex-col justify-between bg-cream p-4">
                  <div className="rounded-2xl border-2 border-wine/40 bg-blush/70 p-3.5 text-center">
                    <span className="rounded-full bg-wine px-2.5 py-0.5 text-[10px] font-bold uppercase text-cream">
                      Dilema 1 de 3
                    </span>
                    <p className="mt-2 font-serif text-base font-bold text-wine">
                      A sogra pediu para convidar mais 18 amigas da caminhada. O que você faz?
                    </p>
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => setGameChoice('A')}
                      className={`w-full rounded-xl border p-2.5 text-left text-xs font-semibold transition ${
                        gameChoice === 'A'
                          ? 'border-wine bg-wine text-cream'
                          : 'border-rose bg-champagne/70 text-wine'
                      }`}
                    >
                      A. Aceitar pra manter a paz (+15 pts)
                    </button>
                    <button
                      type="button"
                      onClick={() => setGameChoice('B')}
                      className={`w-full rounded-xl border p-2.5 text-left text-xs font-semibold transition ${
                        gameChoice === 'B'
                          ? 'border-wine bg-wine text-cream'
                          : 'border-rose bg-champagne/70 text-wine'
                      }`}
                    >
                      B. Explicar com carinho que a lista fechou (+10 pts)
                    </button>
                  </div>

                  <div className="rounded-2xl border border-gold/60 bg-champagne/60 p-3 text-xs text-cocoa">
                    {gameChoice ? (
                      <>
                        <p className="flex items-center gap-1 font-bold text-wine">
                          <Sparkles size={12} /> Consequência
                        </p>
                        <p className="mt-1">
                          {gameChoice === 'A'
                            ? 'Parabéns! +2 mesas de buffet e um novo motivo pra girar a Roleta!'
                            : 'Vitória da noiva! O orçamento agradece e sua paz também!'}
                        </p>
                      </>
                    ) : (
                      <p className="flex items-center justify-center gap-1.5 text-center text-[11px] font-semibold text-wine">
                        <Trophy size={13} /> Escolha A ou B para ver a consequência!
                      </p>
                    )}
                  </div>
                </div>
              </PhoneFrame>

              <div className="text-center md:text-left">
                <p className="kicker">05 · Game &amp; Ranking Diário</p>
                <h3 className="mt-2 font-serif text-3xl text-wine md:text-4xl">
                  &ldquo;Ou você fica doida ou fica doida!&rdquo;
                </h3>
                <p className="mt-4 text-sm leading-relaxed md:text-base">
                  Mais de 50 dilemas reais de noiva em rodadas rápidas de 3 perguntas. Acumule
                  pontos, evolua do nível <strong>Noiva Zen</strong> até{' '}
                  <strong>Noiva Suprema do Caos</strong> no Ranking Diário e compartilhe seus
                  dilemas nos Stories!
                </p>
                <div className="mt-6">
                  <Button href={APP_URL}>
                    Conhecer o App agora <ArrowRight size={14} aria-hidden />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
