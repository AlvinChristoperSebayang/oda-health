import { useLayoutEffect, useRef } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CareFinder from './components/CareFinder'
import Footer from './components/Footer'
import {
  Intro, OpenLate, Services, SocialNeeds, Steps, MedicalHome, Portal, Insurance, Quality, Careers,
} from './components/Sections'
import { initScrollAnimations } from './lib/animations'

export default function App() {
  const main = useRef(null)
  useLayoutEffect(() => initScrollAnimations(document.body), [])

  return (
    <>
      <Header />
      <main id="main" ref={main}>
        <Hero />
        <Intro />
        <OpenLate />
        <Services />
        <SocialNeeds />
        <Steps />
        <CareFinder />
        <MedicalHome />
        <Portal />
        <Insurance />
        <Quality />
        <Careers />
      </main>
      <Footer />
    </>
  )
}
