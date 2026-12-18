import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import {
  Hero, Stats, QuickActions, About, Services, CareBand, Locations, Recognition, Insurance, PortalCTA,
} from './components/Sections'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    // Elements added later (e.g. after switching location region) should show immediately.
    const mo = new MutationObserver(() => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el))
    })
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
}

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <QuickActions />
        <About />
        <Services />
        <CareBand />
        <Locations />
        <Recognition />
        <Insurance />
        <PortalCTA />
      </main>
      <Footer />
    </>
  )
}
