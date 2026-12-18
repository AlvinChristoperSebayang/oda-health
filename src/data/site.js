// All content below was collected from https://odahealth.org (crawled Dec 2026).
const ORIGIN = 'https://odahealth.org'
const PORTAL = 'https://mycw26.eclinicalweb.com/portal2312/jsp/100mp/login.jsp'

export const org = {
  name: 'ODA Primary Health Care Network',
  phone: '(718) 260-4600',
  phoneHref: 'tel:+17182604600',
  navigatorPhone: '(718) 260-4600 x1018',
  portalSupport: '(718) 260-4600 ext. 1121',
  portalUrl: PORTAL,
  origin: ORIGIN,
}

export const links = {
  about: `${ORIGIN}/about/about-us.html`,
  mission: `${ORIGIN}/about/mission.html`,
  quality: `${ORIGIN}/about/quality-metrics.html`,
  insurance: `${ORIGIN}/about/insurance.html`,
  community: `${ORIGIN}/about/community.html`,
  compliance: `${ORIGIN}/about/compliance.html`,
  claims: `${ORIGIN}/about/compliance.html#claims`,
  portalFaq: `${ORIGIN}/about/patient-portal-faqs.html`,
  services: `${ORIGIN}/services/services.html`,
  team: `${ORIGIN}/team/team.html`,
  locations: `${ORIGIN}/locations/locations.html`,
  careers: `${ORIGIN}/forms/careers.html`,
  contact: `${ORIGIN}/forms/contact.html`,
  wallabout: `${ORIGIN}/locations/oda-wallabout-street.html`,
  map: 'https://www.google.com/maps/search/ODA+Primary+Health+Care+Network+Brooklyn',
  pcmh: 'https://pcmh.ahrq.gov/page/defining-pcmh',
  bte: 'https://www.bridgestoexcellence.org/recognition-programs',
}

export const topLinks = [
  { label: 'Careers', href: links.careers },
  { label: 'Community Resources', href: links.community },
  { label: 'Insurance & Billing', href: links.insurance },
]

export const nav = [
  {
    label: 'About',
    children: [
      { label: 'About Us', href: links.about },
      { label: 'Mission & History', href: links.mission },
      { label: 'Quality Metrics', href: links.quality },
      { label: 'Compliance & Claims', href: links.compliance },
    ],
  },
  {
    label: 'Services',
    children: [
      { label: 'Primary Care', href: '#services' },
      { label: 'Specialty Care', href: '#services' },
      { label: 'Dental & Vision', href: '#services' },
      { label: 'Behavioral Health', href: '#services' },
      { label: 'All services', href: links.services },
    ],
  },
  {
    label: 'Locations',
    children: [
      { label: 'ODA Wallabout (open late)', href: links.wallabout },
      { label: 'All Brooklyn centers', href: '#locations' },
      { label: 'Catskills (summer)', href: links.locations },
    ],
  },
  { label: 'Our Care Team', href: links.team },
  {
    label: 'Patients & Visitors',
    children: [
      { label: 'Patient Portal', href: PORTAL },
      { label: 'Patient Portal FAQs', href: links.portalFaq },
      { label: 'Insurance', href: links.insurance },
      { label: 'Community Resources', href: links.community },
      { label: 'Contact Us', href: links.contact },
    ],
  },
]

export const heroSlides = [
  {
    img: '/images/img4.jpg',
    pos: '70% 30%',
    title: 'Treating your family like ours, for over forty years.',
    text: 'Primary, specialty, dental and behavioral health care for Williamsburg, Brooklyn. A not-for-profit health center, open to everyone regardless of ability to pay.',
  },
  {
    img: '/images/hero-care.jpg',
    pos: '70% 35%',
    title: 'When it can’t wait, we’re open until midnight.',
    text: 'ODA Wallabout sees patients 7 days a week, 365 days a year — and our providers are on call by phone 24 hours a day.',
  },
  {
    img: '/images/hero-family.jpg',
    pos: '70% 55%',
    title: 'Everyone deserves high-quality health care.',
    text: 'Most insurance accepted, including Medicare and Medicaid — with sliding-scale fees based on income and family size.',
  },
]

export const quickActions = [
  { icon: 'calendar', title: 'Book an appointment', text: 'Request a visit online', href: PORTAL, ext: true },
  { icon: 'user', title: 'Find a provider', text: 'Search our care team', href: '#find-provider' },
  { icon: 'pin', title: 'Find a location', text: '7 centers in Brooklyn', href: '#locations' },
  { icon: 'clock', title: 'Urgent care', text: 'Until midnight at Wallabout', href: '#open-late' },
  { icon: 'lock', title: 'Patient Portal', text: 'Results, refills, messages', href: PORTAL, ext: true },
]

export const intro = {
  title: 'Everyone deserves high-quality health care, wherever they may live.',
  text: 'Founded on that premise, ODA has provided comprehensive, patient-centered care to underserved communities for over forty years. As a Federally Qualified Health Center and Level 3 Patient-Centered Medical Home, our care is coordinated, personal and available to all.',
}

export const stats = [
  { value: 40, suffix: '+', label: 'Years of community care' },
  { value: 7, suffix: '', label: 'Health centers in Brooklyn' },
  { value: 365, suffix: '', label: 'Days a year, 7 days a week' },
  { value: 24, suffix: 'h', label: 'On-call provider access' },
]

export const openLate = {
  title: 'When it can’t wait, we are open late.',
  text: 'We are committed to supporting your health care needs when and where you need them. Urgent care is available at our Wallabout location until midnight.',
  points: [
    'Services until midnight at ODA Wallabout',
    'Providers available by phone 24 hours a day',
    'Open 7 days a week, 365 days a year',
  ],
}

export const services = [
  { icon: 'stethoscope', title: 'Primary Care', text: 'Check-ups, prevention and everyday care for every age.', items: ['Pediatrics', 'Adolescent Medicine', 'Family Medicine', 'Internal Medicine', 'X-Ray Services'] },
  { icon: 'heartPulse', title: 'Specialty Care', text: 'Specialists who work hand-in-hand with your primary provider.', items: ['Cardiology', 'Endocrinology', 'Dermatology', 'Gastroenterology', 'Podiatry', 'Pulmonology', 'Allergy / Immunology', 'Pediatric Neurology', 'Nutrition Counseling'] },
  { icon: 'clock', title: 'Urgent Care', text: 'Same-day care until midnight at ODA Wallabout.', items: ['Urgent / Extended Care', '24-hour on-call provider'] },
  { icon: 'flower', title: 'Women’s Health', text: 'OB/GYN and maternal fetal medicine.', items: ['OB/GYN', 'Maternal Fetal Medicine', 'Perinatology', 'GYN Oncology'] },
  { icon: 'tooth', title: 'Dental', text: 'Gentle care for adults and children, including endodontics.', items: ['Adult Dentistry', 'Pediatric Dentistry', 'Endodontics'] },
  { icon: 'eye', title: 'Vision', text: 'Ophthalmology, optometry and vision therapy.', items: ['Adult & Pediatric Ophthalmology', 'Optometry', 'Behavioral Optometry', 'Vision Therapy'] },
  { icon: 'activity', title: 'Rehabilitation', text: 'Physical, occupational, speech and pelvic floor therapy.', items: ['Physical Therapy', 'Occupational Therapy', 'Speech Language Pathology', 'Pelvic Floor Therapy'] },
  { icon: 'brain', title: 'Behavioral Health', text: 'Counseling and psychiatric care, close to home.', items: ['Psychiatry', 'Social Work'] },
]

export const steps = [
  { title: 'Call or request a visit', text: 'Reach us at (718) 260-4600 or request an appointment through the Patient Portal.' },
  { title: 'Visit an ODA center', text: 'Seven Brooklyn health centers, with services 7 days a week and transportation available.' },
  { title: 'Receive coordinated care', text: 'Your primary provider coordinates referrals, testing, prescriptions and follow-up.' },
  { title: 'Stay connected', text: 'View results and message your provider in the Patient Portal — plus 24-hour on-call access.' },
]

export const providerSearch = {
  specialties: ['Primary Care', 'Pediatrics', 'Internal Medicine', 'Family Medicine', 'OB/GYN', 'Cardiology', 'Dermatology', 'Endocrinology', 'Gastroenterology', 'Ophthalmology', 'Optometry', 'Dentistry', 'Physical Therapy', 'Speech Language Pathology', 'Psychiatry'],
  languages: ['English', 'Español', 'Yiddish'],
}

export const medicalHome = {
  title: 'A medical home for your whole family.',
  text: 'Primary care at ODA is coordinated closely with the other clinicians you see, resulting in more personalized, effective and efficient care for children and adults alike.',
  cards: [
    { icon: 'users', title: 'One care team', text: 'Your providers share one plan of care.' },
    { icon: 'smile', title: 'Every age', text: 'From newborns to grandparents.' },
    { icon: 'home', title: 'Close to home', text: 'Seven centers in Williamsburg.' },
  ],
}

const DEFAULT_HOURS = 'Sun–Fri · 8AM–8PM'

export const locations = [
  { name: 'ODA Wallabout Health Center', short: 'Wallabout Health Center', address: '74 Wallabout Street', city: 'Brooklyn, NY 11249', phone: '(718) 260-4600', hours: 'Daily · until Midnight', services: 'Primary · Specialty · Urgent care', img: '/images/location-thumbnail-wallabout.jpg', href: links.wallabout, badge: 'Open until midnight', region: 'brooklyn' },
  { name: 'Park Avenue Health Care Center', short: 'Park Avenue Health Care Center', address: '517 Park Avenue', city: 'Brooklyn, NY 11205', phone: '(718) 260-4640', hours: DEFAULT_HOURS, services: 'Primary · Specialty · Urgent care', img: '/images/location-thumbnail-park.jpg', href: `${ORIGIN}/locations/park-avenue.html`, region: 'brooklyn' },
  { name: 'ODA Quality Health Center', short: 'Quality Health Center', address: '432 Bedford Avenue', city: 'Brooklyn, NY 11249', phone: '(718) 387-2408', hours: DEFAULT_HOURS, services: 'Primary · Specialty · Urgent care', img: '/images/location-thumbnail-quality.jpg', href: `${ORIGIN}/locations/quality-health-center.html`, region: 'brooklyn' },
  { name: 'ODA Dental Center', short: 'Dental Center', address: '58 Rutledge Street', city: 'Brooklyn, NY 11249', phone: '(718) 260-4620', hours: DEFAULT_HOURS, services: 'Adult · Pediatric · Endodontics', img: '/images/location-thumbnail-dental.jpg', href: `${ORIGIN}/locations/dental-center.html`, region: 'brooklyn' },
  { name: 'ODA Vision Center', short: 'Vision Center', address: '18 Heyward Street', city: 'Brooklyn, NY 11249', phone: '(718) 260-4660', hours: DEFAULT_HOURS, services: 'Ophthalmology · Optometry', img: '/images/location-thumbnail-vision.jpg', href: `${ORIGIN}/locations/vision-center.html`, region: 'brooklyn' },
  { name: 'ODA Rehabilitation', short: 'Rehabilitation', address: '14 Heyward Street', city: 'Brooklyn, NY 11249', phone: '(718) 260-4660', hours: DEFAULT_HOURS, services: 'Physical · Occupational · Speech', img: '/images/location-thumbnail-heyward.jpg', href: `${ORIGIN}/locations/heyward-street.html`, region: 'brooklyn' },
  { name: 'ODA Women’s Center', short: 'Women’s Center', address: '58 Walton Street', city: 'Brooklyn, NY 11206', phone: '(718) 260-4650', hours: DEFAULT_HOURS, services: 'OB/GYN · Maternal Fetal Medicine', img: '/images/location-thumbnail-placeholder.jpg', href: `${ORIGIN}/locations/womens-center-walton-st.html`, region: 'brooklyn' },
  { name: 'Woodridge Pediatric Services', short: 'Woodridge (July & August)', address: '6 Dairyland Road', city: 'Woodridge, NY 12789', phone: '(845) 434-2060', hours: 'July & August only', services: 'Pediatrics', img: '/images/location-thumbnail-woodridge.jpg', href: `${ORIGIN}/locations/woodridge.html`, region: 'catskills' },
  { name: 'ODA at Monticello', short: 'Monticello (July & August)', address: '60 Jefferson Street', city: 'Monticello, NY 12701', phone: '(845) 794-5090', hours: 'July & August only', services: 'Primary care', img: '/images/location-thumbnail-monticello.jpg', href: `${ORIGIN}/locations/monticello.html`, region: 'catskills' },
]

export const portalFeatures = [
  { icon: 'file', title: 'Lab results', text: 'View and download results' },
  { icon: 'pill', title: 'Medication list', text: 'See your current medications' },
  { icon: 'clipboard', title: 'Visit summaries', text: 'Diagnoses and visit notes' },
  { icon: 'message', title: 'Secure messaging', text: 'Message your doctor' },
]

export const insuranceRows = [
  { label: 'Medicaid', value: 'Accepted', note: 'Incl. Medicaid Managed Care, Family Health Plus & Child Health Plus' },
  { label: 'Medicare', value: 'Accepted' },
  { label: 'Qualified Health Plans', value: 'Most major plans accepted', plans: ['Aetna', 'Empire Blue Cross', 'Fidelis', 'Healthfirst', 'MetroPlus Health', 'Oxford', 'United Healthcare', 'GHI', 'HIP', '1199 SEIU', 'Molina Healthcare', 'Magnacare', 'Guardian', 'Liberty Healthshare', 'Healthplex', 'Americhoice', 'Doral', 'Healthplus'] },
  { label: 'Uninsured patients', value: 'Sliding-scale fees' },
  { label: 'Medicaid members', value: 'Social needs assistance' },
]

export const quality = [
  { icon: 'award', title: 'NCQA Level 3 Patient-Centered Medical Home', text: 'Recognized by the National Committee for Quality Assurance.', cta: 'Learn more', href: links.pcmh },
  { icon: 'badge', title: 'Bridges to Excellence', text: 'Medical Home recognition, 2011 to 2013.', cta: 'Learn more', href: links.bte },
  { icon: 'chart', title: 'Quality Metrics', text: 'Chronic care, coordination and satisfaction reviewed quarterly.', cta: 'View metrics', href: links.quality },
  { icon: 'shield', title: 'Federally Qualified Health Center', text: 'FTCA deemed. Services available regardless of ability to pay.', cta: 'Compliance', href: links.claims },
]

export const footerCols = [
  { title: 'About ODA', links: [['Mission', links.mission], ['Quality Metrics', links.quality], ['Our Care Team', links.team], ['Careers', links.careers]] },
  { title: 'Patients', links: [['Patient Portal', PORTAL], ['Insurance', links.insurance], ['Community Resources', links.community], ['Compliance & Claims', links.compliance]] },
  { title: 'Visit', links: [['Our Services', links.services], ['Our Locations', links.locations], ['Contact Us', links.contact], ['Portal FAQs', links.portalFaq]] },
]

export const legal = {
  ftca: 'ODA is covered under the Federal Tort Claims Act (FTCA) for actions within the scope of deemed employment, pursuant to 42 U.S.C. 233(g)-(n).',
}
