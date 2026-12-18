import { gsap, ScrollTrigger, SplitText, prefersReducedMotion } from './gsap'

/**
 * Scroll-driven animations for the whole page.
 * Elements opt in with data attributes:
 *   data-split        heading revealed line by line (masked)
 *   data-fade         fades/slides up on enter
 *   data-stagger      direct children enter one after another
 *   data-count        number counts up from 0
 *   data-reveal-img   image wipes in with a clip-path + inner zoom
 *   data-parallax     inner image drifts while scrolling (scrubbed)
 *   data-scale        large panel grows from slightly smaller (scrubbed)
 *   data-float        gentle idle floating loop
 *   data-steps        "What to expect" timeline (pinned on desktop)
 */
export function initScrollAnimations(root) {
  if (prefersReducedMotion()) return () => {}

  const mm = gsap.matchMedia()
  const splits = []

  const ctx = gsap.context(() => {
    mm.add(
      { desktop: '(min-width: 900px)', mobile: '(max-width: 899px)' },
      ({ conditions }) => {
        const { desktop } = conditions
        const dist = desktop ? 40 : 24

        // Headings — masked line reveal
        gsap.utils.toArray('[data-split]').forEach((el) => {
          const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' })
          splits.push(split)
          gsap.from(split.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.09,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          })
        })

        // Simple fade-ups
        gsap.utils.toArray('[data-fade]').forEach((el) => {
          gsap.from(el, {
            y: dist, autoAlpha: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        })

        // Staggered groups (cards, lists)
        gsap.utils.toArray('[data-stagger]').forEach((group) => {
          gsap.from(group.children, {
            y: dist * 1.2, autoAlpha: 0, duration: 0.9, ease: 'power3.out',
            stagger: desktop ? 0.08 : 0.06,
            scrollTrigger: { trigger: group, start: 'top 85%', once: true },
          })
        })

        // Counters
        gsap.utils.toArray('[data-count]').forEach((el) => {
          const end = Number(el.dataset.count)
          const obj = { v: 0 }
          gsap.to(obj, {
            v: end, duration: 1.8, ease: 'power2.out',
            onUpdate: () => { el.textContent = Math.round(obj.v) },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        })

        // Image wipes
        gsap.utils.toArray('[data-reveal-img]').forEach((el) => {
          const wrap = el.querySelector('.imgwrap')
          const img = el.querySelector('img')
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
          tl.fromTo(wrap, { clipPath: 'inset(12% 12% 12% 12% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 1.4, ease: 'expo.out' })
            .fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0)
          const card = el.querySelector('.floatcard')
          if (card) tl.from(card, { y: 30, autoAlpha: 0, duration: 0.8, ease: 'back.out(1.6)' }, 0.5)
          if (card) tl.to(card, { y: -8, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 })

          // a touch of scrubbed parallax afterwards
          gsap.to(img, {
            yPercent: desktop ? -6 : -3, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })

        // Parallax backgrounds inside banners
        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          const img = el.querySelector('img')
          gsap.fromTo(img, { yPercent: -8, scale: 1.15 }, {
            yPercent: 8, scale: 1.15, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })

        // Panels that grow into place
        gsap.utils.toArray('[data-scale]').forEach((el) => {
          gsap.fromTo(el, { scale: desktop ? 0.92 : 0.96, clipPath: 'inset(0px round 40px)' }, {
            scale: 1, clipPath: 'inset(0px round 16px)', ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 55%', scrub: 0.6 },
          })
        })

        // Floating cards idle loop
        gsap.utils.toArray('[data-float]').filter((el) => !el.closest('[data-reveal-img]')).forEach((el, i) => {
          gsap.to(el, { y: -8, duration: 2.4 + i * 0.3, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.5 })
        })

        // What to expect — progress timeline
        const stepsSec = document.querySelector('[data-steps]')
        if (stepsSec) {
          const fill = stepsSec.querySelector('.steps__fill')
          const items = gsap.utils.toArray(stepsSec.querySelectorAll('.step'))
          const tl = gsap.timeline({
            scrollTrigger: desktop
              ? { trigger: stepsSec, start: 'top 15%', end: '+=900', scrub: 0.8, pin: true, anticipatePin: 1 }
              : { trigger: stepsSec.querySelector('.steps'), start: 'top 75%', end: 'bottom 55%', scrub: 0.8 },
          })
          tl.fromTo(fill, desktop ? { scaleX: 0 } : { scaleY: 0 }, { ...(desktop ? { scaleX: 1 } : { scaleY: 1 }), ease: 'none', duration: items.length })
          items.forEach((item, i) => {
            tl.fromTo(item, { autoAlpha: 0.25, y: desktop ? 30 : 0 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' }, i * 0.95)
          })
        }

        // Contact cards that overlap the footer
        const contacts = document.querySelector('.contacts')
        if (contacts) {
          gsap.from(contacts.children, {
            y: 60, rotateX: desktop ? -12 : 0, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.1,
            transformPerspective: 800,
            scrollTrigger: { trigger: contacts, start: 'top 90%', once: true },
          })
        }

        // Footer locations
        const footer = document.querySelector('.footer')
        if (footer) {
          gsap.from(footer.querySelectorAll('.footer__locs-grid > a'), {
            autoAlpha: 0, y: 20, stagger: 0.05, duration: 0.7, ease: 'power2.out',
            scrollTrigger: { trigger: '.footer__locs', start: 'top 85%', once: true },
          })
        }
      },
    )
  }, root)

  // Fonts/images can change layout heights after first paint
  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('load', refresh)
  document.fonts?.ready.then(refresh)

  return () => {
    window.removeEventListener('load', refresh)
    splits.forEach((s) => s.revert())
    mm.revert()
    ctx.revert()
  }
}
