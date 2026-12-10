import { ArchPhoto, Polaroid, Reveal, SectionTitle } from './ui'
import { img } from '../data/content'

export function Manifesto() {
  return (
    <section id="manifesto" className="relative overflow-hidden bg-cream py-20 md:py-28 xl:py-32">
      <img src="/images/floral-sprig.jpg" alt="" aria-hidden className="florals absolute right-2 top-6 w-24 md:w-36 xl:w-44" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 dxs:grid-cols-12 dxs:gap-10 xl:gap-16">
        <Reveal className="relative order-2 mx-auto w-full max-w-[18rem] pb-10 xsm:max-w-[20rem] sm:max-w-[23rem] dxs:order-1 dxs:col-span-5 dxs:max-w-none">
          <ArchPhoto src={img.dress} alt="Noiva provando o vestido em um ateliê" className="mx-auto aspect-[3/4] w-[78%] dxs:mx-0" />
          <Polaroid src={img.couple} alt="Casal caminhando de mãos dadas" caption="nós" className="absolute bottom-0 right-0 z-10 aspect-square w-[48%] rotate-[5deg]" />
        </Reveal>
        <div className="order-1 dxs:order-2 dxs:col-span-7 xl:col-span-6 xl:col-start-7">
          <Reveal>
            <SectionTitle kicker="Manifesto" center={false} script="uma história acontecendo todos os dias">
              Porque ser noiva também é viver uma história.
            </SectionTitle>
          </Reveal>
          <Reveal delay={150} className="mt-8 space-y-6 text-base leading-relaxed sm:text-[1.05rem] md:mt-10">
            <p>Entre escolhas, expectativas, descobertas, ansiedade e momentos inesquecíveis, existe uma história acontecendo todos os dias.</p>
            <p className="border-y border-gold/30 py-6 text-center font-serif text-2xl italic leading-snug text-wine sm:text-3xl">
              E ninguém entende melhor essa jornada do que outra noiva.
            </p>
            <p>O Mil Vezes Sim nasceu para conectar mulheres que estão vivendo essa mesma fase, compartilhando experiências e tornando cada etapa ainda mais especial.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
