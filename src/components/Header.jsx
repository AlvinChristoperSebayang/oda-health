import { useEffect, useState } from 'react'
import { nav, org } from '../data/site'
import Icon from './Icon'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="topbar">
        <div className="container topbar__inner">
          <span className="topbar__note">
            <Icon name="clock" size={15} /> Open 365 days · Wallabout open until midnight
          </span>
          <div className="topbar__links">
            <a href={org.phoneHref}>
              <Icon name="phone" size={15} /> 24hr on-call: {org.phone}
            </a>
            <a href={`${org.origin}/about/compliance.html`}>Notice of Privacy</a>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header__inner">
          <a href="#top" className="brand" aria-label="ODA Primary Health Care Network — home">
            <img src="/images/oda-mark.png" alt="" width="44" height="44" />
            <span className="brand__text">
              <strong>ODA</strong>
              <small>Primary Health Care Network</small>
            </span>
          </a>

          <nav className="nav" aria-label="Main">
            <ul>
              {nav.map((item) => (
                <li key={item.label} className={item.children ? 'has-menu' : ''}>
                  <a href={item.href}>
                    {item.label}
                    {item.children && <Icon name="chevron" size={14} />}
                  </a>
                  {item.children && (
                    <ul className="dropdown">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <a href={c.href}>{c.label}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__cta">
            <a className="btn btn--primary" href={org.portalUrl} target="_blank" rel="noreferrer">
              <Icon name="user" size={18} /> Patient Portal
            </a>
            <button
              className="burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? 'close' : 'menu'} size={24} />
            </button>
          </div>
        </div>

        <div className={`mobile-nav ${open ? 'is-open' : ''}`}>
          <ul>
            {nav.map((item) => (
              <li key={item.label}>
                <a href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
                {item.children && (
                  <ul>
                    {item.children.slice(1).map((c) => (
                      <li key={c.label}><a href={c.href}>{c.label}</a></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <a className="btn btn--primary btn--block" href={org.portalUrl} target="_blank" rel="noreferrer">
            Patient Portal
          </a>
          <a className="btn btn--ghost btn--block" href={org.phoneHref}>Call {org.phone}</a>
        </div>
      </header>
    </>
  )
}
