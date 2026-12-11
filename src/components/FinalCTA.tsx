import { ArrowRight } from 'lucide-react'
import { APP_URL, img } from '../data/content'
import { Button, Reveal } from './ui'

export function FinalCTA() {
  return (
    <section id="comecar" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <Reveal className="overflow-hidden rounded-[2.25rem] bg-wine-deep text-cream shadow-[0_34px_80px_-34px_rgba(78,28,35,0.55)]">
          <div className="grid items-center lg:grid-cols-12">
            <div className="p-8 sm:p-12 lg:col-span-7 lg:p-16">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-rose">
                Sua jornada começa aqui
              </p>
              <h2 className="mt-4 font-serif text-[2.35rem] font-normal leading-[1.06] tracking-[-0.015em] text-cream sm:text-5xl lg:text-[3.5rem]">
                Seu grande dia começa{' '}
                <em className="italic text-rose">muito antes do altar.</em>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
                Encontre sua comunidade, organize seus preparativos e aproveite cada momento dessa jornada.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={APP_URL} variant="light" className="w-full sm:w-auto">
                  Faça parte da comunidade <ArrowRight size={15} aria-hidden />
                </Button>
                <a
                  href="#topo"
                  className="inline-flex items-center justify-center rounded-full border border-cream/25 px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream/90 transition-colors hover:border-cream/50 hover:text-cream"
                >
                  Voltar ao topo
                </a>
              </div>
            </div>

            <div className="relative h-72 sm:h-96 lg:col-span-5 lg:h-full lg:min-h-[26rem]">
              <img
                src={img.couple}
                alt="Casal celebrando junto durante os preparativos"
                width={640}
                height={760}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-wine-deep/55 lg:via-transparent"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
