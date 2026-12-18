import { footerLinks, legal, locations, org } from '../data/site'
import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#top" className="brand brand--light">
            <span className="brand__badge"><img src="/images/oda-mark.png" alt="" width="40" height="40" /></span>
            <span className="brand__text">
              <strong>ODA</strong>
              <small>Primary Health Care Network</small>
            </span>
          </a>
          <p>
            A not-for-profit, Federally Qualified Health Center caring for the Williamsburg community for over
            40 years.
          </p>
          <a className="footer__phone" href={org.phoneHref}><Icon name="phone" size={18} /> {org.phone}</a>
        </div>

        <div>
          <h4>Explore</h4>
          <ul>{footerLinks.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
        </div>

        <div>
          <h4>Brooklyn centers</h4>
          <ul>
            {locations.filter((l) => l.region === 'brooklyn').map((l) => (
              <li key={l.name}><a href={l.href}>{l.name.replace('ODA ', '')}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Patients</h4>
          <ul>
            <li><a href={org.portalUrl} target="_blank" rel="noreferrer">Patient Portal</a></li>
            <li><a href={`${org.origin}/about/patient-portal-faqs.html`}>Portal FAQs</a></li>
            <li><a href={`${org.origin}/about/insurance.html`}>Insurance</a></li>
            <li><a href={`${org.origin}/about/community.html`}>Community Resources</a></li>
            <li><a href={`${org.origin}/about/quality-metrics.html`}>Quality Metrics</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer__legal">
        <p>
          <strong>Your privacy matters.</strong> <a href={legal.privacy}>Notice of Patient Privacy</a>
        </p>
        <p>{legal.ftca} <a href={legal.ftcaHref}>More information</a></p>
        <p className="footer__copy">© {new Date().getFullYear()} ODA Primary Health Care Network, Inc. All rights reserved.</p>
      </div>
    </footer>
  )
}
