import { useEffect, useState } from 'react'
import { nav, org, topLinks } from '../data/site'
import Icon from './Icon'

export function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <img src="/images/oda-mark.png" alt="" className="logo__mark" />
      <span className="logo__word">ODA</span>
      <span className="logo__sub">Primary Health<br />Care Network</span>
    </span>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', open)
  }, [open])

  const close = () => { setOpen(false); setSub(null) }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="topbar">
        <div className="container topbar__in">
          <div className="topbar__left">
            <a href={org.phoneHref}><Icon name="phone" size={14} /> 24hr on-call <strong>{org.phone}</strong></a>
            <span className="topbar__sep" />
            <span><Icon name="clock" size={14} /> Open until midnight at Wallabout</span>
          </div>
          <div className="topbar__right">
            {topLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
            <span className="topbar__lang"><Icon name="globe" size={14} /> English</span>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header__in">
          <a href="#top" className="header__logo" aria-label="ODA Primary Health Care Network home"><Logo /></a>

          <nav className="nav" aria-label="Main">
            {nav.map((item) => (
              <div key={item.label} className={`nav__item ${item.children ? 'has-dd' : ''}`}>
                <a href={item.href || '#'} onClick={(e) => item.children && e.preventDefault()}>
                  {item.label} {item.children && <Icon name="down" size={14} />}
                </a>
                {item.children && (
                  <div className="dd">
                    {item.children.map((c) => <a key={c.label} href={c.href}>{c.label}</a>)}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="header__actions">
            <a className="btn btn--outline btn--sm" href={org.portalUrl} target="_blank" rel="noreferrer"><Icon name="lock" size={15} /> Patient Portal</a>
            <a className="btn btn--primary btn--sm" href={org.portalUrl} target="_blank" rel="noreferrer">Book an appointment</a>
          </div>

          <div className="header__mobile">
            <a href="#find-provider" className="icon-btn" aria-label="Find a provider"><Icon name="search" size={20} /></a>
            <button className="icon-btn" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
              <Icon name={open ? 'close' : 'menu'} size={22} />
            </button>
          </div>
        </div>

        <div className={`drawer ${open ? 'is-open' : ''}`}>
          <div className="drawer__body">
            {nav.map((item) => (
              <div key={item.label} className="drawer__group">
                {item.children ? (
                  <>
                    <button className="drawer__link" aria-expanded={sub === item.label} onClick={() => setSub(sub === item.label ? null : item.label)}>
                      {item.label} <Icon name="down" size={18} className={sub === item.label ? 'rot' : ''} />
                    </button>
                    <div className={`drawer__sub ${sub === item.label ? 'is-open' : ''}`}>
                      <div>{item.children.map((c) => <a key={c.label} href={c.href} onClick={close}>{c.label}</a>)}</div>
                    </div>
                  </>
                ) : (
                  <a className="drawer__link" href={item.href} onClick={close}>{item.label} <Icon name="right" size={18} /></a>
                )}
              </div>
            ))}
            <div className="drawer__cta">
              <a className="btn btn--primary btn--block" href={org.portalUrl} target="_blank" rel="noreferrer">Book an appointment</a>
              <a className="btn btn--outline btn--block" href={org.phoneHref}><Icon name="phone" size={16} /> {org.phone}</a>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
