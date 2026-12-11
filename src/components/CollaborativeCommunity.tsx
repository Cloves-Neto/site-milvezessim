import { Lock, MessageSquareHeart, PartyPopper, ShieldAlert, ShoppingBag } from 'lucide-react'
import { Reveal, SectionHeader } from './ui'

const communitySpaces = [
  {
    icon: MessageSquareHeart,
    badge: 'Opção de anonimato',
    badgeIcon: Lock,
    title: 'Confessionário da Noiva',
    text: 'Um espaço acolhedor para compartilhar desabafos, inseguranças e situações difíceis dos preparativos — com escolha de publicar anonimamente.',
    accent: 'bg-wine-deep text-cream',
    mutedText: 'text-cream/80',
    badgeClass: 'bg-cream/15 text-rose',
  },
  {
    icon: PartyPopper,
    badge: 'Conquistas',
    title: 'Mural Fechei!',
    text: 'Compartilhe cada contrato fechado e cada etapa concluída para receber o carinho de quem sabe exatamente o valor de cada avanço.',
    accent: 'border border-rose/70 bg-blush/35 text-wine-deep',
    mutedText: 'text-cocoa',
    badgeClass: 'bg-cream text-wine',
  },
  {
    icon: ShieldAlert,
    badge: 'Troca real',
    title: 'Dicas e alertas',
    text: 'Troque recomendações, aprendizados e cuidados importantes sobre fornecedores e contratos com transparência entre noivas.',
    accent: 'border border-champagne bg-cream text-wine-deep',
    mutedText: 'text-cocoa',
    badgeClass: 'bg-olive/12 text-olive',
  },
  {
    icon: ShoppingBag,
    badge: 'Economia circular',
    title: 'Desapega Noiva',
    text: 'Compre e venda vestidos, véus, sapatos, acessórios, itens de decoração e peças de pré-wedding dentro da própria comunidade.',
    accent: 'border border-champagne bg-champagne/45 text-wine-deep',
    mutedText: 'text-cocoa',
    badgeClass: 'bg-cream text-olive',
  },
]

export function CollaborativeCommunity() {
  return (
    <section id="colaboracao" className="bg-champagne/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <Reveal>
          <SectionHeader
            kicker="Uma comunidade que se ajuda"
            title="Acolhimento, troca honesta e colaboração em cada fase."
            description="Mais do que curtidas: um ambiente pensado para apoiar decisões reais, celebrar vitórias e dividir experiências com respeito."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-14">
          {communitySpaces.map((item, idx) => {
            const Icon = item.icon
            const BadgeIcon = item.badgeIcon
            return (
              <Reveal
                key={item.title}
                delay={idx * 65}
                className={`card-lift flex flex-col justify-between rounded-[2rem] p-6 sm:p-8 ${item.accent}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-current/10">
                    <Icon size={20} aria-hidden />
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${item.badgeClass}`}
                  >
                    {BadgeIcon && <BadgeIcon size={11} aria-hidden />}
                    {item.badge}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-serif text-2xl sm:text-3xl">{item.title}</h3>
                  <p className={`mt-2.5 text-sm leading-relaxed sm:text-base ${item.mutedText}`}>
                    {item.text}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
