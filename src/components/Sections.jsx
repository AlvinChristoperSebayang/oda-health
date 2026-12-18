import { useMemo, useState } from 'react'
import {
  org, stats, about, pillars, serviceGroups, recognitions, locations, insurance,
} from '../data/site'
import Icon from './Icon'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy reveal">
          <p className="eyebrow eyebrow--light">Community health · Williamsburg, Brooklyn</p>
          <h1>
            Treating your family <em>like ours</em> for over 40&nbsp;years.
          </h1>
          <p className="hero__lead">
            Primary, specialty, urgent, dental, vision and behavioral health care — all under one
            trusted network, open 365 days a year and available to everyone, regardless of ability to pay.
          </p>
          <div className="hero__actions">
            <a className="btn btn--accent btn--lg" href={org.portalUrl} target="_blank" rel="noreferrer">
              Book via Patient Portal <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn--outline-light btn--lg" href={org.phoneHref}>
              <Icon name="phone" size={18} /> {org.phone}
            </a>
          </div>
          <ul className="hero__ticks">
            <li><Icon name="check" size={16} /> NCQA Level 3 PCMH</li>
            <li><Icon name="check" size={16} /> Federally Qualified Health Center</li>
            <li><Icon name="check" size={16} /> Most insurance accepted</li>
          </ul>
        </div>

        <div className="hero__visual reveal">
          <div className="hero__photo">
            <img src="/images/img4.jpg" alt="ODA pediatrician holding a smiling toddler" />
          </div>
          <div className="hero__card">
            <span className="pulse" aria-hidden="true" />
            <div>
              <strong>Need care tonight?</strong>
              <span>ODA Wallabout is open until midnight, every day.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Stats() {
  return (
    <section className="stats" aria-label="ODA at a glance">
      <div className="container stats__grid">
        {stats.map((s) => (
          <div key={s.label} className="stat reveal">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function QuickActions() {
  const items = [
    { icon: 'user', title: 'Patient Portal', text: 'Request appointments, view results & message your provider.', href: org.portalUrl, ext: true },
    { icon: 'pin', title: 'Find a Location', text: 'Health centers across Williamsburg + 2 summer sites in the Catskills.', href: '#locations' },
    { icon: 'shield', title: 'Insurance & Fees', text: 'Most plans accepted. Sliding-scale fees if uninsured.', href: '#insurance' },
    { icon: 'phone', title: '24-Hour On-Call', text: `After hours? Reach a provider at ${org.phone}.`, href: org.phoneHref },
  ]
  return (
    <section className="quick">
      <div className="container quick__grid">
        {items.map((it) => (
          <a key={it.title} className="quick__item reveal" href={it.href} {...(it.ext ? { target: '_blank', rel: 'noreferrer' } : {})}>
            <span className="quick__icon"><Icon name={it.icon} size={22} /></span>
            <span>
              <strong>{it.title}</strong>
              <small>{it.text}</small>
            </span>
            <Icon name="arrow" size={18} className="quick__arrow" />
          </a>
        ))}
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="reveal">
          <p className="eyebrow">Centered on your satisfaction</p>
          <h2>Everyone deserves high-quality health care — wherever they may live.</h2>
          <p className="lead">{about.lead}</p>
          {about.body.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <a className="link-arrow" href={`${org.origin}/about/about-us.html`}>
            Our story <Icon name="arrow" size={16} />
          </a>
        </div>
        <div className="about__aside reveal">
          <blockquote className="about__quote">
            <p>{about.history}</p>
            <footer>Founded by {org.founder} · Affiliated with {org.affiliation}</footer>
          </blockquote>
          <div className="pillars">
            {pillars.map((p) => (
              <div key={p.title} className="pillar">
                <Icon name="check" size={18} />
                <div>
                  <strong>{p.title}</strong>
                  <span>{p.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Services() {
  const [active, setActive] = useState(serviceGroups[0].id)
  const group = serviceGroups.find((g) => g.id === active)
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Our services</p>
          <h2>Complete care for every member of the family</h2>
          <p>
            Over 30 primary and specialty services, coordinated by one care team. Appointments 8am–midnight
            at Wallabout, and Sunday–Friday 8am–8pm at our other centers — with transportation available.
          </p>
        </div>

        <div className="services__layout reveal">
          <div className="services__tabs" role="tablist" aria-label="Service categories">
            {serviceGroups.map((g) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={g.id === active}
                className={`svc-tab ${g.id === active ? 'is-active' : ''}`}
                onClick={() => setActive(g.id)}
              >
                <span className="svc-tab__icon"><Icon name={g.icon} size={22} /></span>
                <span>
                  <strong>{g.title}</strong>
                  <small>{g.items.length} services</small>
                </span>
              </button>
            ))}
          </div>

          <div className="services__panel" role="tabpanel" key={group.id}>
            <span className="services__panel-icon"><Icon name={group.icon} size={32} stroke={1.5} /></span>
            <h3>{group.title}</h3>
            <p>{group.blurb}</p>
            <ul className="chips">
              {group.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
            <a className="btn btn--primary" href={`${org.origin}/services/services.html`}>
              Explore all services <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CareBand() {
  return (
    <section className="careband">
      <div className="container careband__inner reveal">
        <div>
          <p className="careband__kicker">Primary care + Specialty care + Urgent care + 24hr on call</p>
          <h2>Because we care — when and where you need us.</h2>
          <p>
            In addition to services until midnight at our Wallabout location, our providers are available by
            phone 24 hours a day for illness or injury that needs immediate attention.
          </p>
        </div>
        <div className="careband__actions">
          <a className="btn btn--accent btn--lg" href={org.phoneHref}>
            <Icon name="phone" size={18} /> Call {org.phone}
          </a>
          <span>After office hours, you’ll reach our on-call provider.</span>
        </div>
      </div>
    </section>
  )
}

export function Locations() {
  const [region, setRegion] = useState('brooklyn')
  const list = useMemo(() => locations.filter((l) => l.region === region), [region])
  const featured = list.find((l) => l.featured)
  const rest = list.filter((l) => !l.featured)

  return (
    <section className="section locations" id="locations">
      <div className="container">
        <div className="section__head section__head--row reveal">
          <div>
            <p className="eyebrow">Our locations</p>
            <h2>Care that’s close to home</h2>
          </div>
          <div className="segmented" role="tablist" aria-label="Region">
            <button role="tab" aria-selected={region === 'brooklyn'} className={region === 'brooklyn' ? 'is-active' : ''} onClick={() => setRegion('brooklyn')}>
              Brooklyn
            </button>
            <button role="tab" aria-selected={region === 'catskills'} className={region === 'catskills' ? 'is-active' : ''} onClick={() => setRegion('catskills')}>
              Catskills · Summer
            </button>
          </div>
        </div>

        {featured && (
          <article className="loc-featured reveal">
            <img src={featured.img} alt={`${featured.name} reception`} />
            <div className="loc-featured__body">
              <span className="badge">{featured.tag}</span>
              <h3>{featured.name}</h3>
              <LocMeta loc={featured} />
              <ul className="chips chips--sm">
                {featured.services.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <a className="btn btn--primary" href={featured.href}>Hours & directions <Icon name="arrow" size={18} /></a>
            </div>
          </article>
        )}

        <div className="loc-grid">
          {rest.map((l) => (
            <article key={l.name} className="loc-card reveal">
              <div className="loc-card__img">
                <img src={l.img} alt={l.name} loading="lazy" className={l.img.includes('placeholder') ? 'is-contain' : ''} />
                {l.tag && <span className="badge badge--float">{l.tag}</span>}
              </div>
              <div className="loc-card__body">
                <h3>{l.name}</h3>
                <LocMeta loc={l} />
                <p className="loc-card__svc">{l.services.join(' · ')}</p>
                <a className="link-arrow" href={l.href}>Hours & directions <Icon name="arrow" size={16} /></a>
              </div>
            </article>
          ))}
        </div>

        <div className="center reveal">
          <a className="btn btn--ghost" href={`${org.origin}/locations/locations.html`}>View all locations</a>
        </div>
      </div>
    </section>
  )
}

function LocMeta({ loc }) {
  return (
    <ul className="loc-meta">
      <li><Icon name="pin" size={16} /> {loc.address}, {loc.city}</li>
      <li><Icon name="phone" size={16} /> <a href={`tel:${loc.phone.replace(/\D/g, '')}`}>{loc.phone}</a> <span className="muted">· Fax {loc.fax}</span></li>
      <li><Icon name="clock" size={16} /> {loc.hours}</li>
    </ul>
  )
}

export function Recognition() {
  return (
    <section className="section recognition">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Quality you can trust</p>
          <h2>Nationally recognized, community rooted</h2>
          <p>
            Quality indicators — chronic disease management, care coordination and patient satisfaction —
            are reviewed quarterly by ODA leadership to keep improving your care.
          </p>
        </div>
        <div className="rec-grid">
          {recognitions.map((r) => (
            <a key={r.title} className="rec-card reveal" href={r.href} target="_blank" rel="noreferrer">
              <div className="rec-card__logo">
                {r.img ? <img src={r.img} alt="" /> : <Icon name="heart" size={34} stroke={1.5} />}
              </div>
              <strong>{r.title}</strong>
              <span>{r.text}</span>
              <em className="link-arrow">Learn more <Icon name="arrow" size={16} /></em>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Insurance() {
  return (
    <section className="section insurance" id="insurance">
      <div className="container insurance__grid">
        <div className="reveal">
          <p className="eyebrow">Insurance & affordability</p>
          <h2>No patient is denied care due to inability to pay.</h2>
          <p>
            We accept most major health insurance, including Qualified Health Plans, Medicare and Medicaid.
            No insurance? We offer sliding-scale fees based on income and family size — and our Insurance
            Navigators can help you enroll in government programs or the NY State Health Exchange.
          </p>
          <div className="navigator">
            <Icon name="phone" size={20} />
            <div>
              <small>Talk to an Insurance Navigator</small>
              <a href="tel:+17182604600,1018">{org.navigatorPhone}</a>
            </div>
          </div>
          <p className="muted small">Please call to verify your coverage, as insurance requirements are subject to change.</p>
        </div>
        <div className="ins-lists reveal">
          <div>
            <h3>Medicare, Medicaid & Managed Care</h3>
            <ul className="chips chips--outline">{insurance.public.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
          <div>
            <h3>Commercial plans</h3>
            <ul className="chips chips--outline">{insurance.commercial.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
          <a className="link-arrow" href={`${org.origin}/about/insurance.html`}>Full insurance details <Icon name="arrow" size={16} /></a>
        </div>
      </div>
    </section>
  )
}

export function PortalCTA() {
  return (
    <section className="portal">
      <div className="container portal__inner reveal">
        <img src="/images/oda-logo-lg.png" alt="" className="portal__mark" aria-hidden="true" />
        <div>
          <h2>Your health, one login away.</h2>
          <p>Use the ODA Patient Portal to manage appointments, view your records and stay connected with your care team.</p>
        </div>
        <div className="portal__actions">
          <a className="btn btn--accent btn--lg" href={org.portalUrl} target="_blank" rel="noreferrer">Open Patient Portal</a>
          <a className="btn btn--outline-light" href={`${org.origin}/about/patient-portal-faqs.html`}>Portal FAQs</a>
        </div>
      </div>
    </section>
  )
}
