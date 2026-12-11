import { useState } from 'react'
import { Bookmark, Heart, Info, MessageCircle } from 'lucide-react'
import { img } from '../data/content'
import { Reveal, SectionHeader } from './ui'

type Category = 'Todas' | 'Vestido' | 'Decoração' | 'Contagem' | 'Música'

type DemoPost = {
  id: string
  user: string
  avatar: string
  when: string
  category: Exclude<Category, 'Todas'>
  hashtag: string
  text: string
  image?: string
  countdownBadge?: string
  likes: number
  comments: number
  sampleComment?: { author: string; text: string }
}

const DEMO_POSTS: DemoPost[] = [
  {
    id: 'p1',
    user: 'clara.noiva',
    avatar: 'C',
    when: 'há 2h',
    category: 'Vestido',
    hashtag: '#provadovestido',
    text: 'Primeira prova do vestido hoje. Achei que não ia chorar, mas quando colocaram o véu não aguentei!',
    image: img.dress,
    likes: 128,
    comments: 34,
    sampleComment: { author: '@luiza.sim', text: 'Esse momento arrepia demais! Aproveita muito.' },
  },
  {
    id: 'p2',
    user: 'ana.e.lucas',
    avatar: 'A',
    when: 'há 5h',
    category: 'Contagem',
    hashtag: '#100dias',
    text: 'Chegamos na marca dos 100 dias! Já atualizei o checklist e o coração está acelerado.',
    countdownBadge: '100 dias',
    likes: 86,
    comments: 21,
  },
  {
    id: 'p3',
    user: 'marina.casando',
    avatar: 'M',
    when: 'ontem',
    category: 'Decoração',
    hashtag: '#paletabotanica',
    text: 'Meninas, testei essa combinação de oliva, champagne e flores claras para o almoço. O que acharam?',
    image: img.details,
    likes: 204,
    comments: 47,
    sampleComment: { author: '@bia.noivinha', text: 'Atemporal e super elegante, salvei de referência!' },
  },
  {
    id: 'p4',
    user: 'sofia.diac',
    avatar: 'S',
    when: 'há 2 dias',
    category: 'Música',
    hashtag: '#cerimonia',
    text: 'Hoje fechamos a playlist da cerimônia. Qual música vocês escolheram para a entrada dos padrinhos?',
    image: img.couple,
    likes: 92,
    comments: 29,
    sampleComment: { author: '@julia.altar', text: 'Escolhemos acústico de cordas, ficou emocionante!' },
  },
]

const CATEGORIES: Category[] = ['Todas', 'Vestido', 'Decoração', 'Contagem', 'Música']

function FeedPostCard({ post }: { post: DemoPost }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)

  return (
    <article className="card-lift flex flex-col justify-between rounded-3xl border border-champagne bg-cream p-4 shadow-[0_14px_34px_-22px_rgba(78,28,35,0.28)] sm:p-5">
      <div>
        <header className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blush font-serif text-base font-semibold text-wine"
            >
              {post.avatar}
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-wine-deep">@{post.user}</p>
              <p className="text-xs text-muted">{post.when}</p>
            </div>
          </div>
          <span className="rounded-full bg-champagne px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-olive">
            {post.category}
          </span>
        </header>

        <p className="mt-3 text-sm leading-relaxed text-cocoa">
          {post.text}{' '}
          <span className="font-medium text-wine">{post.hashtag}</span>
        </p>

        {post.image && (
          <img
            src={post.image}
            alt={`Exemplo ilustrativo de publicação na categoria ${post.category}`}
            width={520}
            height={390}
            loading="lazy"
            className="mt-3.5 aspect-[4/3] w-full rounded-2xl object-cover"
          />
        )}

        {post.countdownBadge && (
          <div className="mt-3.5 flex aspect-[16/9] flex-col items-center justify-center rounded-2xl bg-wine-deep p-6 text-center text-cream">
            <span className="font-serif text-4xl italic sm:text-5xl">{post.countdownBadge}</span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-rose">
              para o nosso sim
            </span>
          </div>
        )}
      </div>

      <div>
        <footer className="mt-4 flex items-center gap-5 border-t border-champagne pt-3 text-xs text-muted">
          <button
            type="button"
            onClick={() => setLiked((v) => !v)}
            aria-pressed={liked}
            aria-label="Curtir publicação demonstrativa"
            className="pressable inline-flex items-center gap-1.5 font-medium transition-colors hover:text-wine"
          >
            <Heart size={16} className={liked ? 'fill-wine text-wine' : ''} />
            <span className="tabular-nums">{post.likes + (liked ? 1 : 0)}</span>
          </button>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <MessageCircle size={16} aria-hidden /> {post.comments}
          </span>
          <button
            type="button"
            onClick={() => setSaved((v) => !v)}
            aria-pressed={saved}
            aria-label="Salvar publicação demonstrativa"
            className="pressable ml-auto transition-colors hover:text-wine"
          >
            <Bookmark size={16} className={saved ? 'fill-wine text-wine' : ''} />
          </button>
        </footer>

        {post.sampleComment && (
          <p className="mt-3 rounded-xl bg-champagne/55 px-3 py-2 text-xs leading-relaxed text-cocoa">
            <span className="font-semibold text-wine-deep">{post.sampleComment.author}</span>{' '}
            {post.sampleComment.text}
          </p>
        )}
      </div>
    </article>
  )
}

export function CommunityFeed() {
  const [activeCategory, setActiveCategory] = useState<Category>('Todas')

  const filtered =
    activeCategory === 'Todas'
      ? DEMO_POSTS
      : DEMO_POSTS.filter((p) => p.category === activeCategory)

  return (
    <section id="comunidade" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Column */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              kicker="Conheça a comunidade"
              title="Um feed cheio de histórias que se parecem com a sua."
              description="Compartilhe suas descobertas, peça opiniões, encontre inspirações e acompanhe outras noivas durante os preparativos."
            />

            {/* Category Filter Pills */}
            <div className="mt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Filtre o exemplo por assunto
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`pressable rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-wine text-cream'
                          : 'border border-champagne bg-champagne/45 text-cocoa hover:border-rose'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>
            </div>

            <p className="mt-7 flex items-start gap-2.5 rounded-2xl border border-champagne bg-champagne/35 p-4 text-xs leading-relaxed text-cocoa">
              <Info size={16} className="mt-0.5 shrink-0 text-olive" aria-hidden />
              Demonstração ilustrativa da interface do feed. As publicações acima são exemplos visuais do produto, não depoimentos reais.
            </p>
          </Reveal>

          {/* Right Feed Grid */}
          <div className="lg:col-span-8">
            <div className="rounded-[2rem] border border-champagne bg-champagne/35 p-4 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-olive">
                  Feed das Noivas
                </span>
                <span className="rounded-full bg-cream px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-wine">
                  Demonstração de interface
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {filtered.map((post) => (
                  <FeedPostCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
