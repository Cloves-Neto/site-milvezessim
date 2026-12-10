import { useState } from 'react'
import { Heart, MessageCircle, Bookmark, Info } from 'lucide-react'
import { Reveal, SectionTitle } from './ui'
import { img } from '../data/content'

type Post = { user: string; when: string; text: string; image?: string; likes: number; comments: number; comment?: string; tag?: string }

// Publicações FICTÍCIAS, apenas para demonstrar a interface.
const posts: Post[] = [
  { user: 'noiva.exemplo', when: 'há 2h', text: 'Finalmente escolhi meu vestido!', image: img.dress, likes: 128, comments: 34, comment: 'Que emoção! Conta tudo 💕' },
  { user: 'futura.esposa', when: 'há 5h', text: 'Faltam 100 dias para o nosso SIM!', tag: '100 dias', likes: 86, comments: 21 },
  { user: 'diario.da.noiva', when: 'ontem', text: 'Meninas, encontrei uma ideia incrível para a decoração.', image: img.details, likes: 204, comments: 47, comment: 'Salvei aqui!' },
  { user: 'quase.casada', when: 'ontem', text: 'Hoje foi dia de escolher as músicas da cerimônia. 🎶', likes: 64, comments: 18, comment: 'Qual entrou pra entrada?' },
  { user: 'rumo.ao.sim', when: 'há 3 dias', text: 'Compartilhando uma das minhas memórias favoritas.', image: img.couple, likes: 172, comments: 29 },
]

function PostCard({ p }: { p: Post }) {
  const [liked, setLiked] = useState(false)
  return (
    <article className="mb-4 break-inside-avoid rounded-2xl border border-champagne bg-white p-4 shadow-[0_10px_30px_-18px_rgba(105,83,77,.5)] transition-transform duration-500 hover:-translate-y-1 sm:mb-6">
      <header className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-blush font-serif text-wine" aria-hidden>{p.user[0].toUpperCase()}</span>
        <div className="text-sm"><p className="font-medium text-wine">@{p.user}</p><p className="text-xs text-cocoa/60">{p.when}</p></div>
      </header>
      <p className="mt-3 text-[0.95rem]">{p.text}</p>
      {p.image && <img src={p.image} alt="" loading="lazy" className="mt-3 aspect-[4/3] w-full rounded-xl object-cover" />}
      {p.tag && <div className="mt-3 grid aspect-[4/2] place-items-center rounded-xl bg-wine text-center font-serif text-4xl italic text-cream">{p.tag}<span className="block font-sans text-xs not-italic tracking-[.3em] uppercase">para o sim</span></div>}
      <footer className="mt-4 flex items-center gap-5 text-sm text-cocoa/70">
        <button onClick={() => setLiked(!liked)} aria-pressed={liked} aria-label="Curtir (demonstração)" className="flex items-center gap-1.5 transition hover:text-wine">
          <Heart size={18} className={`transition ${liked ? 'scale-110 fill-wine text-wine' : ''}`} /> {p.likes + (liked ? 1 : 0)}
        </button>
        <span className="flex items-center gap-1.5"><MessageCircle size={18} aria-hidden /> {p.comments}</span>
        <Bookmark size={18} className="ml-auto" aria-hidden />
      </footer>
      {p.comment && <p className="mt-3 rounded-lg bg-cream px-3 py-2 text-sm"><span className="font-medium text-wine">@amiga.noiva</span> {p.comment}</p>}
    </article>
  )
}

export function Community() {
  return (
    <section id="comunidade" className="overflow-hidden bg-cream py-20 md:py-28 xl:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 dxs:grid-cols-[1fr_1.55fr] lg:grid-cols-[1fr_1.7fr] xl:grid-cols-[1fr_2fr] xl:gap-14">
          <Reveal className="dxs:sticky dxs:top-28 dxs:self-start">
            <SectionTitle kicker="A comunidade" center={false} script="você não está sozinha">Tem uma noiva vivendo algo parecido com você.</SectionTitle>
            <p className="mt-6 text-base leading-relaxed sm:text-lg">Um mural para dividir conquistas, dúvidas, ideias e aqueles pequenos momentos que só quem está vivendo entende.</p>
            <p className="mt-8 flex items-start gap-2 rounded-lg border border-gold/40 bg-white/60 p-4 text-sm">
              <Info size={18} className="mt-0.5 shrink-0 text-wine" aria-hidden />
              Publicações fictícias, criadas apenas para ilustrar a interface da plataforma. Não são depoimentos reais.
            </p>
          </Reveal>
          <Reveal delay={150} className="relative pt-2 sm:pt-0">
            <span className="absolute -top-2 right-3 z-10 rotate-2 rounded-full bg-wine px-3.5 py-1 text-[0.58rem] uppercase tracking-widest text-cream sm:-top-4 sm:right-4 sm:rotate-3 sm:px-4 sm:text-[0.6rem]">Demonstração de interface</span>
            <div className="columns-1 gap-4 rounded-[1.5rem] border border-gold/30 bg-blush/40 p-3 xsm:p-4 sm:columns-2 sm:gap-6 sm:rounded-[2rem] md:p-8" aria-label="Exemplo ilustrativo do mural">
              {posts.map(p => <PostCard key={p.user} p={p} />)}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
