import { useState, type FormEvent } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { Florals, Reveal, SectionTitle } from './ui'
import { img } from '../data/content'
import { submitLead, type LeadResult } from '../services/leads'

export function FinalCTA() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<LeadResult | null>(null)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true); setResult(null)
    setResult(await submitLead({ name: name.trim() || undefined, email: email.trim() }))
    setLoading(false)
  }

  const input = 'w-full rounded-full border border-gold/40 bg-white px-5 py-3 text-sm text-cocoa outline-none placeholder:text-cocoa/50 focus:border-wine focus:ring-2 focus:ring-wine/20'

  return (
    <section id="lista" className="paper relative overflow-hidden py-20 md:py-28 xl:py-32">
      <Reveal className="relative mx-auto max-w-6xl px-3 xsm:px-5 md:px-8">
        <div className="grid overflow-hidden rounded-[1.5rem] border border-gold/30 bg-cream shadow-[0_30px_60px_-30px_rgba(105,83,77,.35)] sm:rounded-[2rem] dxs:grid-cols-[1.25fr_.75fr]">
          <div className="p-6 xsm:p-8 md:p-10 lg:p-12 xl:p-14">
            <SectionTitle kicker="Lista de interesse" center={false} script="Mil momentos, mil histórias e um grande SIM.">
              Seu SIM tem uma história. Vamos viver essa jornada juntas?
            </SectionTitle>
            <p className="mt-6 max-w-lg font-serif text-lg italic sm:text-xl">Entre para a lista de interesse e seja uma das primeiras a conhecer o Mil Vezes Sim.</p>

            {result?.status === 'success' ? (
              <p role="status" className="mt-8 rounded-2xl bg-blush/50 p-6 font-serif text-2xl italic text-wine">Pronto! Você está na lista. Avisaremos assim que lançarmos. ♡</p>
            ) : (
              <form onSubmit={onSubmit} className="mt-8 grid max-w-lg gap-3 sm:grid-cols-2">
                <label className="sr-only" htmlFor="lead-name">Seu nome (opcional)</label>
                <input id="lead-name" value={name} onChange={e => setName(e.target.value)} autoComplete="given-name" placeholder="Seu nome (opcional)" className={input} />
                <label className="sr-only" htmlFor="lead-email">Seu e-mail</label>
                <input id="lead-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" placeholder="Seu melhor e-mail" className={input} />
                <button type="submit" disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-wine px-6 py-3.5 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-cream transition hover:-translate-y-0.5 hover:bg-wine/90 disabled:opacity-70 sm:col-span-2 sm:w-auto sm:justify-self-start sm:px-7 sm:text-[0.7rem] sm:tracking-[0.25em]">
                  {loading && <Loader2 className="animate-spin" size={16} aria-hidden />}
                  Quero saber quando lançar {!loading && <ArrowRight size={14} aria-hidden />}
                </button>
                <div aria-live="polite" className="text-sm sm:col-span-2">
                  {result?.status === 'unavailable' && <p className="text-wine">As inscrições na lista de interesse ainda não estão abertas. Seu e-mail não foi registrado — volte em breve!</p>}
                  {result?.status === 'error' && <p className="text-wine">{result.message}</p>}
                </div>
                <p className="text-xs text-cocoa/60 sm:col-span-2">Usaremos seu e-mail apenas para avisar sobre o lançamento. Veja a <a href="#privacidade" className="underline">Política de privacidade</a>.</p>
              </form>
            )}
          </div>
          <div className="relative order-first aspect-[4/5] max-h-[26rem] w-full sm:aspect-auto sm:h-[26rem] md:h-[28rem] dxs:order-none dxs:max-h-none dxs:h-auto">
            <img src={img.veil} alt="Noiva com véu ao vento" loading="lazy" className="h-full w-full object-cover object-[50%_15%]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-wine/70 via-wine/20 to-transparent" aria-hidden />
            <p className="absolute bottom-5 left-6 font-hand text-3xl leading-tight text-cream drop-shadow sm:text-4xl">Crie memórias<br />viva cada sim</p>
          </div>
        </div>
      </Reveal>
      <Florals side="left" className="-bottom-10 -left-20 w-40 md:w-72" />
    </section>
  )
}
