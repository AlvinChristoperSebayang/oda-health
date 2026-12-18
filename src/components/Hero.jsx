import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, SplitText, prefersReducedMotion } from '../lib/gsap'
import { heroSlides, quickActions, org } from '../data/site'
import Icon from './Icon'

const DURATION = 7

export default function Hero() {
  const [index, setIndex] = useState(0)
  const root = useRef(null)
  const bar = useRef(null)
  const first = useRef(true)

  const go = (dir) => setIndex((i) => (i + dir + heroSlides.length) % heroSlides.length)

  // Slide change: crossfade image + reveal headline lines, then run the progress bar.
  useLayoutEffect(() => {
    const reduce = prefersReducedMotion()
    // Crossfade lives outside the context so it is not reverted between slides.
    const imgs = root.current.querySelectorAll('.hero__img')
    imgs.forEach((el, i) => {
      const img = el.querySelector('img')
      gsap.killTweensOf([el, img])
      if (i === index) {
        gsap.set(el, { zIndex: 2 })
        gsap.to(el, { autoAlpha: 1, duration: reduce || first.current ? 0 : 1.1, ease: 'power2.out' })
        gsap.fromTo(img, { scale: 1.12 }, { scale: 1, duration: reduce ? 0 : DURATION + 1.5, ease: 'none' })
      } else {
        gsap.set(el, { zIndex: 1 })
        gsap.to(el, { autoAlpha: 0, duration: reduce ? 0 : 1.1, delay: 0.15 })
      }
    })

    const ctx = gsap.context(() => {
      if (!reduce) {
        const split = SplitText.create('.hero__slide.is-active .hero__title', { type: 'lines', mask: 'lines', linesClass: 'line' })
        const tl = gsap.timeline({ delay: first.current ? 0.2 : 0.15 })
        tl.from(split.lines, { yPercent: 105, duration: 1, ease: 'expo.out', stagger: 0.1 })
          .from('.hero__slide.is-active .hero__text', { y: 20, autoAlpha: 0, duration: 0.8, ease: 'power3.out' }, '-=0.7')
        if (first.current) {
          tl.from('.hero__btns > *', { y: 20, autoAlpha: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out' }, '-=0.55')
            .from('.hero__controls', { autoAlpha: 0, duration: 0.6 }, '-=0.4')
            .from('.quickbar__item', { y: 40, autoAlpha: 0, stagger: 0.07, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        }
      }
      first.current = false

      gsap.fromTo(bar.current, { scaleX: 0 }, {
        scaleX: 1, duration: DURATION, ease: 'none',
        onComplete: () => setIndex((i) => (i + 1) % heroSlides.length),
      })
    }, root)
    return () => ctx.revert()
  }, [index])

  // Scroll parallax for the background + content drift.
  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.to('.hero__media', {
        yPercent: 18, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero__content', {
        y: -60, autoAlpha: 0.2, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 20%', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__stage">
        <div className="hero__media" aria-hidden="true">
          {heroSlides.map((s, i) => (
            <div key={s.img} className="hero__img" style={{ opacity: i === 0 ? 1 : 0 }}>
              <img src={s.img} alt="" style={{ objectPosition: s.pos }} />
            </div>
          ))}
        </div>
        <div className="hero__shade" aria-hidden="true" />

        <div className="container hero__content">
          {/* All slides share one grid cell, so the hero keeps the height of the tallest slide. */}
          <div className="hero__copy">
            {heroSlides.map((s, i) => (
              <div key={s.title} className={`hero__slide ${i === index ? 'is-active' : ''}`} aria-hidden={i !== index}>
                {i === 0 ? <h1 className="hero__title">{s.title}</h1> : <h2 className="hero__title">{s.title}</h2>}
                <p className="hero__text">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="hero__btns">
            <a className="btn btn--white" href={org.portalUrl} target="_blank" rel="noreferrer">Book an appointment <Icon name="arrow" size={16} /></a>
            <a className="btn btn--ghost-light" href="#locations">Find a location</a>
          </div>
          <div className="hero__controls">
            <span className="hero__count">0{index + 1}<i>/0{heroSlides.length}</i></span>
            <span className="hero__progress"><span ref={bar} /></span>
            <button className="hero__arrow" aria-label="Previous slide" onClick={() => go(-1)}><Icon name="left" size={16} /></button>
            <button className="hero__arrow" aria-label="Next slide" onClick={() => go(1)}><Icon name="right" size={16} /></button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="quickbar">
          {quickActions.map((q) => (
            <a key={q.title} className="quickbar__item" href={q.href} {...(q.ext ? { target: '_blank', rel: 'noreferrer' } : {})}>
              <span className="quickbar__icon"><Icon name={q.icon} size={20} /></span>
              <span className="quickbar__txt"><strong>{q.title}</strong><small>{q.text}</small></span>
              <Icon name="right" size={16} className="quickbar__chev" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
