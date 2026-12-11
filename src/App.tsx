import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { PainPoints } from './components/PainPoints'
import { ValuePillars } from './components/ValuePillars'
import { CommunityFeed } from './components/CommunityFeed'
import { PlanningTools } from './components/PlanningTools'
import { ExperiencesSection } from './components/ExperiencesSection'
import { CollaborativeCommunity } from './components/CollaborativeCommunity'
import { AppVisualShowcase } from './components/AppVisualShowcase'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-wine focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-cream"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <PainPoints />
        <ValuePillars />
        <CommunityFeed />
        <PlanningTools />
        <ExperiencesSection />
        <CollaborativeCommunity />
        <AppVisualShowcase />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
