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
  { icon: 'pin', title: 'Find a location', text: '10 sites in Brooklyn', href: '#locations' },
  { icon: 'clock', title: 'Urgent care', text: 'Until midnight at Wallabout', href: '#open-late' },
  { icon: 'lock', title: 'Patient Portal', text: 'Results, refills, messages', href: PORTAL, ext: true },
]

export const intro = {
  title: 'Everyone deserves high-quality health care, wherever they may live.',
  text: 'Founded on that premise, ODA has provided comprehensive, patient-centered care to underserved communities for over forty years. As a Federally Qualified Health Center and Level 3 Patient-Centered Medical Home, our care is coordinated, personal and available to all.',
}

export const stats = [
  { value: 40, suffix: '+', label: 'Years of community care' },
  { value: 10, suffix: '', label: 'Sites across Brooklyn' },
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
  { title: 'Visit an ODA center', text: 'Ten Brooklyn sites, with services 7 days a week and transportation available.' },
  { title: 'Receive coordinated care', text: 'Your primary provider coordinates referrals, testing, prescriptions and follow-up.' },
  { title: 'Stay connected', text: 'View results and message your provider in the Patient Portal — plus 24-hour on-call access.' },
]

export const medicalHome = {
  title: 'A medical home for your whole family.',
  text: 'Primary care at ODA is coordinated closely with the other clinicians you see, resulting in more personalized, effective and efficient care for children and adults alike.',
  cards: [
    { icon: 'users', title: 'One care team', text: 'Your providers share one plan of care.' },
    { icon: 'smile', title: 'Every age', text: 'From newborns to grandparents.' },
    { icon: 'home', title: 'Close to home', text: 'Ten sites across Brooklyn.' },
  ],
}

// Weekly hours from each center's page on odahealth.org (school-year schedule).
// Index 0 = Sunday … 6 = Saturday. Each day is [open, close] in 24h decimal hours, or null when closed.
const h = (sun, weekday, fri, sat = null) => [sun, weekday, weekday, weekday, weekday, fri, sat]

// Service categories used by the care finder filter.
export const serviceFilters = [
  { id: 'primary', label: 'Primary care', icon: 'stethoscope' },
  { id: 'pediatrics', label: 'Pediatrics', icon: 'baby' },
  { id: 'urgent', label: 'Urgent care', icon: 'timer' },
  { id: 'specialty', label: 'Specialty care', icon: 'heartPulse' },
  { id: 'womens', label: 'Women’s health / OB-GYN', icon: 'flower' },
  { id: 'dental', label: 'Dental', icon: 'tooth' },
  { id: 'vision', label: 'Vision & eye care', icon: 'eye' },
  { id: 'rehab', label: 'Rehabilitation & therapy', icon: 'activity' },
  { id: 'behavioral', label: 'Social work', icon: 'users' },
  { id: 'xray', label: 'X-ray', icon: 'bone' },
]

export const areaFilters = [
  { id: 'williamsburg', label: 'Williamsburg & Bed-Stuy', icon: 'building' },
  { id: 'crown-heights', label: 'Crown Heights', icon: 'pin' },
  { id: 'catskills', label: 'Catskills', hint: 'July & August only', icon: 'mountain' },
]

export const timeFilters = [
  { id: 'now', label: 'Open now', icon: 'clock' },
  { id: 'evening', label: 'Open after 7 PM', icon: 'moon' },
  { id: 'sunday', label: 'Open on Sundays', icon: 'sun' },
  { id: 'midnight', label: 'Open until midnight', icon: 'timer' },
]

export const locations = [
  { id: 'wallabout', name: 'ODA Wallabout Health Center', short: 'Wallabout Health Center', address: '74 Wallabout Street', city: 'Brooklyn, NY 11249', phone: '(718) 260-4600', lat: 40.699061, lng: -73.960695, area: 'williamsburg', region: 'brooklyn',
    cats: ['primary', 'pediatrics', 'urgent', 'specialty', 'xray'], services: 'Primary · Specialty · Urgent care · X-ray',
    clinical: ['Pediatrics', 'Internal Medicine', 'Family Medicine', 'Urgent Care', 'Allergy/Immunology', 'Endocrinology', 'Cardiology', 'Dermatology', 'Podiatry', 'Gastroenterology', 'Nutrition', 'X-Rays'],
    week: [[9, 24], [8, 24], [8, 24], [8, 24], [8, 24], [8, 24], [10, 24]], hours: 'Daily · until Midnight', badge: 'Open until midnight',
    img: '/images/location-thumbnail-wallabout.jpg', href: links.wallabout },
  { id: 'park', name: 'Park Avenue Health Care Center', short: 'Park Avenue', address: '517 Park Avenue', city: 'Brooklyn, NY 11205', phone: '(718) 260-4640', lat: 40.696957, lng: -73.955814, area: 'williamsburg', region: 'brooklyn',
    cats: ['primary', 'pediatrics', 'urgent', 'specialty'], services: 'Primary · Specialty · Urgent care',
    clinical: ['Pediatrics', 'Internal Medicine', 'Family Medicine', 'Gastroenterology', 'Wound Care', 'Nutrition'],
    week: h([9, 17.5], [9, 18.5], [9, 17.5]), hours: 'Sun–Fri · from 9AM',
    img: '/images/location-thumbnail-park.jpg', href: `${ORIGIN}/locations/park-avenue.html` },
  { id: 'quality', name: 'ODA Quality Health Center', short: 'Quality Health Center', address: '432 Bedford Avenue', city: 'Brooklyn, NY 11249', phone: '(718) 387-2408', lat: 40.709107, lng: -73.964386, area: 'williamsburg', region: 'brooklyn',
    cats: ['primary', 'pediatrics', 'urgent', 'specialty'], services: 'Primary · Specialty · Urgent care',
    clinical: ['Pediatrics', 'Internal Medicine', 'Nutrition', 'Podiatry', 'Urgent Care'],
    week: h([9, 18], [9, 21], [9, 20]), hours: 'Sun–Fri · Mon–Thu until 9PM',
    img: '/images/location-thumbnail-quality.jpg', href: `${ORIGIN}/locations/quality-health-center.html` },
  { id: 'dental', name: 'ODA Dental Center', short: 'Dental Center', address: '58 Rutledge Street', city: 'Brooklyn, NY 11249', phone: '(718) 260-4620', lat: 40.700317, lng: -73.959576, area: 'williamsburg', region: 'brooklyn',
    cats: ['dental'], services: 'Adult · Pediatric · Endodontics',
    clinical: ['Adult Dentistry', 'Pediatric Dentistry', 'Endodontics'],
    week: h([9, 18], [9, 19], [9, 14]), hours: 'Sun–Fri · from 9AM',
    img: '/images/location-thumbnail-dental.jpg', href: `${ORIGIN}/locations/dental-center.html` },
  { id: 'vision', name: 'ODA Vision Center', short: 'Vision Center', address: '18 Heyward Street', city: 'Brooklyn, NY 11249', phone: '(718) 260-4660', lat: 40.699838, lng: -73.958559, area: 'williamsburg', region: 'brooklyn',
    cats: ['vision'], services: 'Ophthalmology · Optometry',
    clinical: ['Adult & Pediatric Ophthalmology', 'Optometry', 'Behavioral Optometry', 'Vision Therapy'],
    week: h([10, 17], [9, 17], [9, 12.5]), hours: 'Sun–Fri · from 9AM',
    img: '/images/location-thumbnail-vision.jpg', href: `${ORIGIN}/locations/vision-center.html` },
  { id: 'rehab', name: 'ODA Rehabilitation', short: 'Rehabilitation', address: '14 Heyward Street', city: 'Brooklyn, NY 11249', phone: '(718) 260-4660', lat: 40.699788, lng: -73.958837, area: 'williamsburg', region: 'brooklyn',
    cats: ['rehab', 'behavioral'], services: 'Physical · Occupational · Speech',
    clinical: ['Physical Therapy', 'Occupational Therapy', 'Speech Therapy', 'Pelvic Floor Therapy', 'Social Work'],
    week: h([8, 17], [8, 19.5], [8, 12.5]), hours: 'Sun–Fri · from 8AM',
    img: '/images/location-thumbnail-heyward.jpg', href: `${ORIGIN}/locations/heyward-street.html` },
  { id: 'womens', name: 'ODA Women’s Center', short: 'Women’s Center', address: '58 Walton Street', city: 'Brooklyn, NY 11206', phone: '(718) 260-4650', lat: 40.701393, lng: -73.950394, area: 'williamsburg', region: 'brooklyn',
    cats: ['womens'], services: 'OB/GYN · Maternal Fetal Medicine',
    clinical: ['OB/GYN', 'Maternal Fetal Medicine'],
    week: h(null, [9, 19], [9, 13]), hours: 'Mon–Fri · from 9AM',
    img: '/images/location-thumbnail-placeholder.jpg', href: `${ORIGIN}/locations/womens-center-walton-st.html` },
  { id: 'east', name: 'ODA East', short: 'ODA East', address: '251 Wallabout Street', city: 'Brooklyn, NY 11206', phone: '(718) 260-4690', lat: 40.700478, lng: -73.951221, area: 'williamsburg', region: 'brooklyn',
    cats: ['primary', 'pediatrics', 'specialty', 'vision'], services: 'Primary · Dermatology · Podiatry · Optometry',
    clinical: ['Internal Medicine', 'Pediatrics', 'Family Medicine', 'Dermatology', 'Podiatry', 'Optometry'],
    week: null, hours: 'Call for hours',
    img: '/images/location-thumbnail-placeholder.jpg', href: links.locations },
  { id: 'therapy', name: 'ODA Therapy', short: 'ODA Therapy', address: '347 Flushing Avenue', city: 'Brooklyn, NY 11205', phone: '(718) 260-4600', lat: 40.698355, lng: -73.961393, area: 'williamsburg', region: 'brooklyn',
    cats: ['rehab', 'behavioral'], services: 'Physical · Occupational · Speech',
    clinical: ['Speech Therapy', 'Occupational Therapy', 'Physical Therapy', 'Social Work'],
    week: null, hours: 'Call for hours',
    img: '/images/location-thumbnail-placeholder.jpg', href: links.locations },
  { id: 'crown-heights', name: 'ODA Crown Heights', short: 'Crown Heights', address: '779 East New York Avenue', city: 'Brooklyn, NY 11203', phone: '(718) 260-4670', lat: 40.662688, lng: -73.936693, area: 'crown-heights', region: 'brooklyn',
    cats: ['pediatrics', 'specialty'], services: 'Pediatrics · Podiatry',
    clinical: ['Pediatrics', 'Podiatry'],
    week: null, hours: 'Call for hours',
    img: '/images/location-thumbnail-crown-heights.jpg', href: links.locations },
  { id: 'woodridge', name: 'ODA Woodridge Pediatric Services', short: 'Woodridge (July & August)', address: '6 Dairyland Road', city: 'Woodridge, NY 12789', phone: '(845) 434-2060', lat: 41.709779, lng: -74.571392, area: 'catskills', region: 'catskills', seasonal: true,
    cats: ['primary', 'pediatrics', 'urgent', 'specialty'], services: 'Pediatrics · Internal Medicine · Urgent care',
    clinical: ['Pediatrics', 'Internal Medicine', 'Podiatry', 'Urgent Care'],
    week: h([10, 17.5], [10, 17.5], [10, 13.5]), hours: 'July & August only',
    img: '/images/location-thumbnail-woodridge.jpg', href: `${ORIGIN}/locations/woodridge.html` },
  { id: 'monticello', name: 'ODA at Monticello', short: 'Monticello (July & August)', address: '60 Jefferson Street', city: 'Monticello, NY 12701', phone: '(845) 794-5090', lat: 41.659918, lng: -74.695855, area: 'catskills', region: 'catskills', seasonal: true,
    cats: ['primary', 'pediatrics', 'urgent', 'specialty', 'womens'], services: 'Pediatrics · OB/GYN · Urgent care',
    clinical: ['Pediatrics', 'Internal Medicine', 'Podiatry', 'OB/GYN', 'Urgent Care'],
    week: h([10, 18.5], [10, 18.5], [10, 17.5]), hours: 'July & August only',
    img: '/images/location-thumbnail-monticello.jpg', href: `${ORIGIN}/locations/monticello.html` },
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
