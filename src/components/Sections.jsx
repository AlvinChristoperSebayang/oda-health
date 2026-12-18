import { useState } from 'react'
import {
  org, links, intro, stats, openLate, services, steps, providerSearch, medicalHome, locations,
  portalFeatures, insuranceRows, quality,
} from '../data/site'
import Icon from './Icon'

const ext = { target: '_blank', rel: 'noreferrer' }

function Head({ title, text, children, light }) {
  return (
    <div className={`shead ${light ? 'shead--light' : ''}`}>
      <div>
        <h2 data-split>{title}</h2>
        {text && <p data-fade>{text}</p>}
      </div>
      {children && <div className="shead__actions" data-fade>{children}</div>}
    </div>
  )
}

export function Intro() {
  return (
    <section className="section intro">
      <div className="container intro__grid">
        <div>
          <h2 data-split>{intro.title}</h2>
          <p data-fade>{intro.text}</p>
          <a className="link" href={links.about} data-fade>Learn more <Icon name="arrow" size={16} /></a>
        </div>
        <div className="stats" data-stagger>
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <strong><span data-count={s.value}>{s.value}</span>{s.suffix}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function OpenLate() {
  return (
    <section className="section section--tight openlate" id="open-late">
      <div className="container openlate__grid">
        <div className="openlate__media" data-reveal-img>
          <div className="imgwrap"><img src="/images/location-thumbnail-wallabout.jpg" alt="Reception desk at ODA Wallabout Health Center" /></div>
          <div className="floatcard" data-float>
            <span className="floatcard__icon"><Icon name="pin" size={16} /></span>
            <span><strong>ODA Wallabout Health Center</strong><small>74 Wallabout Street, Brooklyn</small></span>
          </div>
        </div>
        <div>
          <h2 data-split>{openLate.title}</h2>
          <p data-fade>{openLate.text}</p>
          <ul className="checks" data-stagger>
            {openLate.points.map((p) => <li key={p}><Icon name="check" size={16} /> {p}</li>)}
          </ul>
          <div className="btnrow" data-fade>
            <a className="btn btn--primary" href={links.wallabout}><Icon name="nav" size={15} /> Get directions</a>
            <a className="btn btn--outline" href={org.phoneHref}><Icon name="phone" size={15} /> {org.phone}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Services() {
  const [open, setOpen] = useState(null)
  return (
    <section className="section bg-soft services" id="services">
      <div className="container">
        <Head title="Our services" text="Comprehensive primary, specialty, dental and behavioral health care, coordinated across one network.">
          <a className="btn btn--outline btn--sm" href={links.services}>View all services <Icon name="arrow" size={15} /></a>
        </Head>
        <div className="svc" data-stagger>
          {services.map((s, i) => (
            <article key={s.title} className={`svc__card ${open === i ? 'is-open' : ''}`}>
              <button className="svc__top" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                <span className="svc__icon"><Icon name={s.icon} size={20} /></span>
                <h3>{s.title}</h3>
                <Icon name="down" size={18} className="svc__chev" />
              </button>
              <p>{s.text}</p>
              <div className="svc__more"><div>
                <ul>{s.items.map((it) => <li key={it}><Icon name="check" size={13} />{it}</li>)}</ul>
              </div></div>
              <a className="link link--sm" href={links.services}>Learn more <Icon name="arrow" size={14} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SocialNeeds() {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="banner" data-scale>
          <div className="banner__bg" data-parallax><img src="/images/community.jpg" alt="" /></div>
          <div className="banner__body">
            <span className="tag" data-fade>For Medicaid members</span>
            <h2 data-split>Help with housing, food and other social needs.</h2>
            <p data-fade>Medicaid members can receive assistance connecting to social needs services. Talk to our care team to get started.</p>
            <div className="btnrow" data-fade>
              <a className="btn btn--white btn--sm" href={links.community}>Learn more <Icon name="arrow" size={15} /></a>
              <a className="btn btn--ghost-light btn--sm" href={org.phoneHref}>Call {org.phone}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Steps() {
  return (
    <section className="section steps-sec" data-steps>
      <div className="container">
        <Head title="What to expect" text="New to ODA? Here’s how care works, from your first call to follow-up." />
        <div className="steps">
          <div className="steps__track"><span className="steps__fill" /></div>
          {steps.map((s, i) => (
            <div key={s.title} className="step">
              <span className="step__dot" />
              <span className="step__num">Step {String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FindProvider() {
  const brooklyn = locations.filter((l) => l.region === 'brooklyn')
  return (
    <section className="section section--flush" id="find-provider">
      <div className="container">
        <div className="finder" data-scale>
          <div className="finder__copy">
            <h2 data-split>Find a provider</h2>
            <p data-fade>Search ODA clinicians by specialty, location or language spoken.</p>
          </div>
          <form className="finder__form" action={links.team} method="get" data-fade>
            <label className="field">
              <span>Specialty</span>
              <select name="specialty" defaultValue=""><option value="">All specialties</option>{providerSearch.specialties.map((s) => <option key={s}>{s}</option>)}</select>
              <Icon name="down" size={16} />
            </label>
            <label className="field">
              <span>Location</span>
              <select name="location" defaultValue=""><option value="">Any ODA center</option>{brooklyn.map((l) => <option key={l.name}>{l.short}</option>)}</select>
              <Icon name="down" size={16} />
            </label>
            <label className="field">
              <span>Language</span>
              <select name="language" defaultValue=""><option value="">Any language</option>{providerSearch.languages.map((s) => <option key={s}>{s}</option>)}</select>
              <Icon name="down" size={16} />
            </label>
            <button className="btn btn--primary finder__btn" type="submit"><Icon name="search" size={16} /> Search</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export function MedicalHome() {
  return (
    <section className="section medhome">
      <div className="container medhome__grid">
        <div>
          <h2 data-split>{medicalHome.title}</h2>
          <p data-fade>{medicalHome.text}</p>
          <div className="minis" data-stagger>
            {medicalHome.cards.map((c) => (
              <div key={c.title} className="mini">
                <Icon name={c.icon} size={18} />
                <strong>{c.title}</strong>
                <span>{c.text}</span>
              </div>
            ))}
          </div>
          <div className="btnrow" data-fade>
            <a className="btn btn--primary" href={org.portalUrl} {...ext}>Become a patient <Icon name="arrow" size={15} /></a>
            <a className="btn btn--outline" href={links.team}>Meet our providers</a>
          </div>
        </div>
        <div className="medhome__media" data-reveal-img>
          <div className="imgwrap"><img src="/images/img4.jpg" alt="ODA pediatrician with a young patient" /></div>
          <div className="floatcard floatcard--left" data-float>
            <span className="floatcard__icon"><Icon name="award" size={16} /></span>
            <span><strong>NCQA Level 3</strong><small>Patient-Centered Medical Home</small></span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Locations() {
  const list = locations.filter((l) => l.region === 'brooklyn').slice(0, 6)
  return (
    <section className="section section--top0 locs" id="locations">
      <div className="container">
        <Head title="Our locations" text="Seven health centers in Williamsburg, plus two seasonal sites in the Catskills, open July and August.">
          <a className="btn btn--outline btn--sm" href={links.map} {...ext}><Icon name="map" size={15} /> Map view</a>
          <a className="btn btn--primary btn--sm" href={links.locations}>All locations <Icon name="arrow" size={15} /></a>
        </Head>
        <div className="locs__grid" data-stagger>
          {list.map((l) => (
            <article key={l.name} className="loc">
              <a className="loc__img" href={l.href}>
                <img src={l.img} alt={l.name} loading="lazy" />
                {l.badge && <span className="loc__badge"><i /> {l.badge}</span>}
              </a>
              <div className="loc__body">
                <h3>{l.name}</h3>
                <ul>
                  <li><Icon name="pin" size={14} /> {l.address}, {l.city}</li>
                  <li><Icon name="phone" size={14} /> <a href={`tel:${l.phone.replace(/\D/g, '')}`}>{l.phone}</a></li>
                  <li><Icon name="stethoscope" size={14} /> {l.services}</li>
                </ul>
                <div className="loc__foot">
                  <a className="link link--sm" href={l.href}>Hours & directions <Icon name="arrow" size={14} /></a>
                  <a className="loc__call" href={`tel:${l.phone.replace(/\D/g, '')}`}>Call</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <a className="btn btn--primary btn--block locs__more" href={links.locations}>View all locations</a>
      </div>
    </section>
  )
}

export function Portal() {
  return (
    <section className="section section--top0">
      <div className="container">
        <div className="portal" data-fade>
          <div>
            <h2 data-split>Manage your care online with the Patient Portal.</h2>
            <p data-fade>View lab results, your medication list and visit summaries, and message your care team securely, any time.</p>
            <div className="btnrow" data-fade>
              <a className="btn btn--primary" href={org.portalUrl} {...ext}><Icon name="lock" size={15} /> Sign in to the portal</a>
              <a className="btn btn--outline btn--white-bg" href={links.portalFaq}>How to enroll</a>
            </div>
          </div>
          <div className="portal__list" data-stagger>
            {portalFeatures.map((f) => (
              <a key={f.title} href={org.portalUrl} {...ext} className="portal__row">
                <span className="portal__icon"><Icon name={f.icon} size={17} /></span>
                <span><strong>{f.title}</strong><small>{f.text}</small></span>
                <Icon name="right" size={16} className="portal__chev" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Insurance() {
  const [open, setOpen] = useState(false)
  return (
    <section className="section section--top0 insurance" id="insurance">
      <div className="container ins__grid">
        <div>
          <h2 data-split>Insurance and payment</h2>
          <p data-fade>ODA accepts most major health insurance, including Qualified Health Plans, Medicare and Medicaid. If you do not have insurance, we offer sliding-scale fees based on your income and family size.</p>
          <p className="small muted" data-fade>Need help enrolling? Call an Insurance Navigator at <a href="tel:+17182604600,1018">{org.navigatorPhone}</a>.</p>
          <a className="link" href={links.insurance} data-fade>Insurance information <Icon name="arrow" size={16} /></a>
        </div>
        <div className="ins__table" data-stagger>
          {insuranceRows.map((r) => (
            <div key={r.label} className={`ins__row ${r.plans ? 'has-plans' : ''} ${r.plans && open ? 'is-open' : ''}`}>
              {r.plans ? (
                <button className="ins__line" aria-expanded={open} onClick={() => setOpen(!open)}>
                  <Icon name="check" size={16} /> <strong>{r.label}</strong>
                  <span>{r.value} <Icon name="down" size={14} className="ins__chev" /></span>
                </button>
              ) : (
                <div className="ins__line">
                  <Icon name="check" size={16} /> <strong>{r.label}</strong><span>{r.value}</span>
                </div>
              )}
              {r.plans && (
                <div className="ins__plans"><div><ul>{r.plans.map((p) => <li key={p}>{p}</li>)}</ul></div></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Quality() {
  return (
    <section className="section bg-soft">
      <div className="container">
        <Head title="Quality you can trust" text="Recognized for coordinated, patient-centered care." />
        <div className="qual" data-stagger>
          {quality.map((q) => (
            <a key={q.title} className="qual__card" href={q.href} {...ext}>
              <span className="qual__icon"><Icon name={q.icon} size={20} /></span>
              <strong>{q.title}</strong>
              <span>{q.text}</span>
              <em className="link link--sm">{q.cta} <Icon name="arrow" size={14} /></em>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Careers() {
  return (
    <section className="section section--tight careers-sec">
      <div className="container">
        <div className="careers" data-scale>
          <div className="careers__body">
            <h2 data-split>Build your career in community health.</h2>
            <p data-fade>Join the clinicians, nurses and support staff who have cared for Brooklyn families for over forty years.</p>
            <a className="btn btn--white btn--sm" href={links.careers} data-fade>See open positions <Icon name="arrow" size={15} /></a>
          </div>
          <div className="careers__img" data-parallax><img src="/images/careers.jpg" alt="ODA clinical team" /></div>
        </div>
      </div>
    </section>
  )
}
