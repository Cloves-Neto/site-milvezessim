import { lazy, Suspense } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Manifesto } from './components/Manifesto'
import { Features } from './components/Features'
import { AppShowcase } from './components/AppShowcase'
import { Community } from './components/Community'
const Gamification = lazy(() => import('./components/Gamification').then(m => ({ default: m.Gamification })))
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-wine focus:px-4 focus:py-2 focus:text-cream">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Manifesto />
        <Features />
        <AppShowcase />
        <Community />
        <Suspense fallback={<section id="desafios" className="min-h-[60rem] bg-cream" />}><Gamification /></Suspense>
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
