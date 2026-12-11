import { Reveal, SectionHeader } from './ui'

const situations = [
  {
    num: '01',
    title: 'Informações espalhadas em mil lugares',
    text: 'Prints no celular, pastas salvas, planilhas soltas e anotações difíceis de encontrar na hora de decidir.',
  },
  {
    num: '02',
    title: 'Grupos de WhatsApp difíceis de acompanhar',
    text: 'Centenas de mensagens fora de ordem onde boas dicas se perdem em poucos minutos.',
  },
  {
    num: '03',
    title: 'Falta de referências confiáveis',
    text: 'Encontrar recomendações sinceras de fornecedores e experiências reais de outras noivas.',
  },
  {
    num: '04',
    title: 'Orçamentos difíceis de comparar',
    text: 'Sem saber se um valor faz sentido para a sua cidade, estilo de festa e número de convidados.',
  },
  {
    num: '05',
    title: 'Decisões que parecem não acabar',
    text: 'Cada escolha puxa outra — do vestido e buffet ao roteiro do Dia C.',
  },
  {
    num: '06',
    title: 'Saudade de conversar com quem entende',
    text: 'Nem todo mundo ao redor vive o mesmo ritmo, a mesma ansiedade e a mesma empolgação dos preparativos.',
  },
]

export function PainPoints() {
  return (
    <section id="dor" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left sticky narrative */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              kicker="A jornada real"
              title="Entre inspirações, orçamentos e decisões, organizar um casamento pode parecer uma jornada sem fim."
            />
            <p className="mt-6 border-l-2 border-wine pl-5 font-serif text-2xl italic leading-snug text-wine sm:text-[1.7rem]">
              E se você pudesse compartilhar tudo isso com quem está vivendo exatamente a mesma experiência?
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              O Mil Vezes Sim nasce para transformar os meses antes do altar em uma fase mais leve, organizada e acompanhada de perto por outras noivas.
            </p>
          </Reveal>

          {/* Right editorial numbered list (2 columns on sm+, crisp typographic grid) */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {situations.map((item, idx) => (
              <Reveal
                key={item.num}
                delay={idx * 45}
                className="rounded-2xl border border-champagne bg-champagne/30 p-5 sm:p-6"
              >
                <span className="font-serif text-sm italic text-gold">{item.num}</span>
                <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-wine-deep">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cocoa">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
