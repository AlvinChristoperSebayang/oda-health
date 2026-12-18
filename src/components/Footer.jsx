import { footerCols, legal, links, locations, org } from '../data/site'
import { Logo } from './Header'
import Icon from './Icon'

const contacts = [
  { icon: 'phone', kicker: 'Call us, day or night', title: org.phone, text: 'Providers on call 24 hours', href: org.phoneHref },
  { icon: 'calendar', kicker: 'Book an appointment', title: 'Request a visit', text: 'Through the Patient Portal', href: org.portalUrl, ext: true },
  { icon: 'lock', kicker: 'Patient Portal', title: 'Sign in', text: 'Results, refills and messages', href: org.portalUrl, ext: true },
]

export default function Footer() {
  const brooklyn = locations.filter((l) => l.region === 'brooklyn').slice(0, 7)
  return (
    <footer className="footer">
      <div className="container">
        <div className="contacts">
          {contacts.map((c, i) => (
            <a key={c.title} className={`contact ${i === 0 ? 'contact--primary' : ''}`} href={c.href} {...(c.ext ? { target: '_blank', rel: 'noreferrer' } : {})}>
              <span className="contact__icon"><Icon name={c.icon} size={20} /></span>
              <span className="contact__body">
                <small>{c.kicker}</small>
                <strong>{c.title}</strong>
                <span>{c.text}</span>
              </span>
              <span className="contact__arrow"><Icon name="arrowUp" size={16} /></span>
            </a>
          ))}
        </div>

        <div className="footer__locs" data-fade>
          <div className="footer__locs-head">
            <h4>Our locations</h4>
            <a href={links.map} target="_blank" rel="noreferrer">View on map <Icon name="arrow" size={14} /></a>
          </div>
          <div className="footer__locs-grid">
            {brooklyn.map((l) => (
              <a key={l.name} href={l.href}>
                <strong>{l.name}</strong>
                <span>{l.address}</span>
                <span>{l.phone}</span>
              </a>
            ))}
            <a href={links.locations}>
              <strong>Catskills (July & August)</strong>
              <span>Woodridge · Monticello</span>
              <span>(845) 434-2060</span>
            </a>
          </div>
        </div>

        <div className="footer__main">
          <div className="footer__brand" data-fade>
            <Logo light />
            <p>A not-for-profit, Federally Qualified Health Center. Services available to all, regardless of ability to pay.</p>
          </div>
          {footerCols.map((col) => (
            <div key={col.title} className="footer__col" data-fade>
              <h4>{col.title}</h4>
              {col.links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
            </div>
          ))}
        </div>

        <div className="footer__legal">
          <p>{legal.ftca} <a href={links.claims}>More information</a></p>
          <div>
            <a href={links.compliance}>Notice of Patient Privacy</a>
            <a href={links.contact}>Contact</a>
            <span>© {new Date().getFullYear()} ODA Primary Health Care Network, Inc.</span>
          </div>
        </div>
      </div>

      <div className="mbar">
        <a href={org.phoneHref} className="mbar__call"><Icon name="phone" size={16} /> Call</a>
        <a href={org.portalUrl} target="_blank" rel="noreferrer" className="mbar__book">Book an appointment</a>
      </div>
    </footer>
  )
}
