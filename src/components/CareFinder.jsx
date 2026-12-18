import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { locations, serviceFilters, areaFilters, timeFilters, links, org } from '../data/site'
import Icon from './Icon'

const TZ = 'America/New_York'
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// Current day/hour in New York, wherever the visitor is.
function nyNow() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short', hour: 'numeric', minute: 'numeric', month: 'numeric', hourCycle: 'h23' }).formatToParts(new Date())
  const get = (t) => parts.find((p) => p.type === t)?.value
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, hour: Number(get('hour')) + Number(get('minute')) / 60, month: Number(get('month')) }
}

const fmt = (h) => {
  if (h >= 24) return 'midnight'
  const hr = Math.floor(h), min = Math.round((h - hr) * 60)
  const ampm = hr >= 12 ? 'PM' : 'AM'
  const h12 = hr % 12 || 12
  return `${h12}${min ? `:${String(min).padStart(2, '0')}` : ''} ${ampm}`
}

function inSeason(loc, now) {
  return !loc.seasonal || now.month === 7 || now.month === 8
}

function isOpenNow(loc, now) {
  if (!loc.week || !inSeason(loc, now)) return false
  const d = loc.week[now.day]
  return !!d && now.hour >= d[0] && now.hour < d[1]
}

function status(loc, now) {
  if (!loc.week) return { tone: 'muted', text: 'Call for hours' }
  if (!inSeason(loc, now)) return { tone: 'muted', text: 'Open July & August' }
  const today = loc.week[now.day]
  if (today && now.hour >= today[0] && now.hour < today[1]) return { tone: 'open', text: `Open now · until ${fmt(today[1])}` }
  if (today && now.hour < today[0]) return { tone: 'closed', text: `Closed · opens ${fmt(today[0])}` }
  for (let i = 1; i <= 7; i++) {
    const d = (now.day + i) % 7
    if (loc.week[d]) return { tone: 'closed', text: `Closed · opens ${i === 1 ? 'tomorrow' : DAYS[d]} ${fmt(loc.week[d][0])}` }
  }
  return { tone: 'muted', text: 'Call for hours' }
}

function matchesTime(loc, time, now) {
  if (!time) return true
  if (!loc.week) return false
  if (time === 'now') return isOpenNow(loc, now)
  if (time === 'evening') return loc.week.some((d) => d && d[1] > 19)
  if (time === 'sunday') return !!loc.week[0]
  if (time === 'midnight') return loc.week.some((d) => d && d[1] >= 24)
  return true
}

// Straight-line distance in miles.
function miles(a, b) {
  const R = 3958.8, toRad = (x) => (x * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat), dLng = toRad(b.lng - a.lng)
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(s))
}

const directionsUrl = (loc, origin) => {
  const q = new URLSearchParams({ api: '1', destination: `${loc.name}, ${loc.address}, ${loc.city}` })
  if (origin) q.set('origin', `${origin.lat},${origin.lng}`)
  return `https://www.google.com/maps/dir/?${q}`
}
const tel = (p) => `tel:${p.replace(/\D/g, '')}`

function pinIcon(n, state) {
  return L.divIcon({
    className: '',
    html: `<span class="cf-pin cf-pin--${state}"><b>${n}</b></span>`,
    iconSize: [34, 42],
    iconAnchor: [17, 40],
  })
}

export default function CareFinder() {
  const [service, setService] = useState('')
  const [area, setArea] = useState('')
  const [time, setTime] = useState('')
  const [origin, setOrigin] = useState(null)
  const [geo, setGeo] = useState('idle') // idle | loading | denied
  const [active, setActive] = useState(null)
  const [now, setNow] = useState(nyNow)

  const mapEl = useRef(null)
  const map = useRef(null)
  const markers = useRef({})
  const youMarker = useRef(null)
  const listEl = useRef(null)

  // Keep "open now" honest while the page stays open.
  useEffect(() => {
    const t = setInterval(() => setNow(nyNow()), 60000)
    return () => clearInterval(t)
  }, [])

  const results = useMemo(() => {
    let list = locations.filter((l) =>
      (!service || l.cats.includes(service)) && (!area || l.area === area) && matchesTime(l, time, now))
    if (origin) list = list.map((l) => ({ ...l, dist: miles(origin, l) })).sort((a, b) => a.dist - b.dist)
    return list
  }, [service, area, time, origin, now])

  const filtered = !!(service || area || time)

  // Create the map once.
  useEffect(() => {
    const m = L.map(mapEl.current, { scrollWheelZoom: false, zoomControl: false, attributionControl: true })
    L.control.zoom({ position: 'bottomright' }).addTo(m)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(m)
    m.setView([40.6995, -73.957], 14)
    map.current = m
    const ro = new ResizeObserver(() => m.invalidateSize())
    ro.observe(mapEl.current)
    return () => { ro.disconnect(); m.remove(); map.current = null; markers.current = {} }
  }, [])

  // Sync markers with the current results.
  useEffect(() => {
    const m = map.current
    if (!m) return
    Object.values(markers.current).forEach((mk) => mk.remove())
    markers.current = {}
    results.forEach((l, i) => {
      const mk = L.marker([l.lat, l.lng], { icon: pinIcon(i + 1, l.id === active ? 'active' : 'idle'), riseOnHover: true, title: l.name })
        .addTo(m)
        .on('click', () => select(l.id, false))
      markers.current[l.id] = mk
    })
    // Frame the results: prefer the Brooklyn cluster unless only far sites match.
    const pts = results.filter((l) => l.region === 'brooklyn')
    const frame = (pts.length ? pts : results).map((l) => [l.lat, l.lng])
    if (origin && pts.length) frame.push([origin.lat, origin.lng])
    if (frame.length === 1) m.flyTo(frame[0], 15, { duration: 0.8 })
    else if (frame.length > 1) m.flyToBounds(frame, { padding: [48, 48], maxZoom: 15, duration: 0.8 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [results])

  // Restyle pins when the selection changes.
  useEffect(() => {
    results.forEach((l, i) => markers.current[l.id]?.setIcon(pinIcon(i + 1, l.id === active ? 'active' : 'idle')))
    if (active) markers.current[active]?.setZIndexOffset(1000)
  }, [active, results])

  function select(id, fromList = true) {
    setActive(id)
    const l = locations.find((x) => x.id === id)
    if (!l || !map.current) return
    map.current.flyTo([l.lat, l.lng], Math.max(map.current.getZoom(), 15), { duration: 0.7 })
    if (!fromList) {
      const card = listEl.current?.querySelector(`[data-id="${id}"]`)
      card?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }

  function locate() {
    if (!navigator.geolocation) { setGeo('denied'); return }
    setGeo('loading')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const o = { lat: pos.coords.latitude, lng: pos.coords.longitude }
        setOrigin(o)
        setGeo('idle')
        if (map.current) {
          youMarker.current?.remove()
          youMarker.current = L.marker([o.lat, o.lng], { icon: L.divIcon({ className: '', html: '<span class="cf-you"></span>', iconSize: [18, 18], iconAnchor: [9, 9] }), title: 'Your location' }).addTo(map.current)
        }
      },
      () => setGeo('denied'),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    )
  }

  function reset() {
    setService(''); setArea(''); setTime(''); setActive(null)
  }

  const sel = locations.find((l) => l.id === active)

  return (
    <section className="section cf" id="locations">
      <div className="container">
        <div className="finder cf__bar" id="find-provider" data-scale>
          <div className="finder__copy">
            <h2 data-split>Find care near you</h2>
            <p data-fade>Filter our {locations.length} sites by service, area or opening hours, then get directions in one tap.</p>
          </div>
          <div className="finder__form" data-fade>
            <label className="field">
              <span>Service</span>
              <select value={service} onChange={(e) => { setService(e.target.value); setActive(null) }}>
                <option value="">All services</option>
                {serviceFilters.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
              <Icon name="down" size={16} />
            </label>
            <label className="field">
              <span>Area</span>
              <select value={area} onChange={(e) => { setArea(e.target.value); setActive(null) }}>
                <option value="">All areas</option>
                {areaFilters.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
              <Icon name="down" size={16} />
            </label>
            <label className="field">
              <span>When</span>
              <select value={time} onChange={(e) => { setTime(e.target.value); setActive(null) }}>
                <option value="">Any time</option>
                {timeFilters.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
              <Icon name="down" size={16} />
            </label>
            <button type="button" className="btn btn--primary finder__btn" onClick={locate} disabled={geo === 'loading'}>
              <Icon name="nav" size={16} /> {geo === 'loading' ? 'Locating…' : origin ? 'Update location' : 'Near me'}
            </button>
          </div>
        </div>

        <div className="cf__meta" data-fade>
          <p aria-live="polite">
            <strong>{results.length}</strong> {results.length === 1 ? 'site matches' : 'sites match'}
            {origin && ' · sorted by distance from you'}
            {geo === 'denied' && <span className="cf__warn"> · Location unavailable, allow location access to sort by distance</span>}
          </p>
          {filtered && <button type="button" className="cf__reset" onClick={reset}><Icon name="close" size={14} /> Clear filters</button>}
        </div>

        <div className="cf__grid" data-fade>
          <div className="cf__list" ref={listEl}>
            {results.length === 0 && (
              <div className="cf__empty">
                <Icon name="search" size={22} />
                <strong>No site matches all three filters.</strong>
                <p>Try another time, or call us. Providers are on call 24 hours at <a href={org.phoneHref}>{org.phone}</a>.</p>
                <button type="button" className="btn btn--outline btn--sm" onClick={reset}>Clear filters</button>
              </div>
            )}
            {results.map((l, i) => {
              const st = status(l, now)
              return (
                <article key={l.id} data-id={l.id} className={`cf__card ${l.id === active ? 'is-active' : ''}`}
                  onClick={() => select(l.id)} onKeyDown={(e) => { if (e.key === 'Enter') select(l.id) }} tabIndex={0} aria-label={`${l.name}, ${l.address}`}>
                  <span className="cf__num">{i + 1}</span>
                  <div className="cf__body">
                    <div className="cf__head">
                      <h3>{l.name}</h3>
                      {l.dist != null && <span className="cf__dist">{l.dist < 10 ? l.dist.toFixed(1) : Math.round(l.dist)} mi</span>}
                    </div>
                    <p className="cf__addr">{l.address}, {l.city}</p>
                    <p className={`cf__status cf__status--${st.tone}`}><i />{st.text}</p>
                    <ul className="cf__tags">{l.clinical.slice(0, l.id === active ? 20 : 4).map((c) => <li key={c}>{c}</li>)}
                      {l.id !== active && l.clinical.length > 4 && <li className="cf__more">+{l.clinical.length - 4}</li>}
                    </ul>
                    <div className="cf__actions">
                      <a className="btn btn--primary btn--sm" href={directionsUrl(l, origin)} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                        <Icon name="nav" size={14} /> Directions
                      </a>
                      <a className="btn btn--outline btn--sm" href={tel(l.phone)} onClick={(e) => e.stopPropagation()}><Icon name="phone" size={14} /> {l.phone}</a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="cf__mapwrap">
            <div className="cf__map" ref={mapEl} role="region" aria-label="Map of ODA locations" />
            {sel && (
              <div className="cf__pop">
                <button type="button" className="cf__popx" aria-label="Close" onClick={() => setActive(null)}><Icon name="close" size={14} /></button>
                <strong>{sel.name}</strong>
                <span>{sel.address}, {sel.city}</span>
                {sel.week && (
                  <ul className="cf__week">
                    {DAYS.map((d, i) => (
                      <li key={d} className={i === now.day ? 'is-today' : ''}>
                        <span>{d.slice(0, 3)}</span>
                        <span>{sel.week[i] ? `${fmt(sel.week[i][0])} – ${fmt(sel.week[i][1])}` : 'Closed'}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sel.week && sel.region === 'brooklyn' && sel.id !== 'wallabout' && <small>School-year hours · summer and holiday hours may differ.</small>}
                <a className="btn btn--primary btn--sm btn--block" href={directionsUrl(sel, origin)} target="_blank" rel="noreferrer"><Icon name="nav" size={14} /> Get directions</a>
              </div>
            )}
          </div>
        </div>

        <div className="cf__getting" data-stagger>
          <div><Icon name="building" size={18} /><span><strong>Subway</strong>J, M, Z (south) · G (east) to the main campus</span></div>
          <div><Icon name="map" size={18} /><span><strong>Bus</strong>B57, B39, B44, B46, B54, B59, B61</span></div>
          <div><Icon name="users" size={18} /><span><strong>Free transportation</strong>For patients who need it. <a href={org.phoneHref}>Call {org.phone}</a></span></div>
          <div><Icon name="user" size={18} /><span><strong>Looking for a clinician?</strong><a href={links.team}>Browse our care team</a></span></div>
        </div>
      </div>
    </section>
  )
}
