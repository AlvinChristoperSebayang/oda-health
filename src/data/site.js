// All content below was collected from https://odahealth.org (crawled Dec 2026).
const ORIGIN = 'https://odahealth.org'

export const org = {
  name: 'ODA Primary Health Care Network',
  shortName: 'ODA',
  phone: '(718) 260-4600',
  phoneHref: 'tel:+17182604600',
  navigatorPhone: '(718) 260-4600 x1018',
  portalUrl: 'https://mycw26.eclinicalweb.com/portal2312/jsp/100mp/login.jsp',
  founder: 'Rabbi Zvi Kestenbaum',
  affiliation: 'Mt. Sinai Beth Israel Medical Center',
  origin: ORIGIN,
}

export const nav = [
  {
    label: 'About',
    href: `${ORIGIN}/about/about-us.html`,
    children: [
      { label: 'About Us', href: `${ORIGIN}/about/about-us.html` },
      { label: 'Mission', href: `${ORIGIN}/about/mission.html` },
      { label: 'Quality Metrics', href: `${ORIGIN}/about/quality-metrics.html` },
      { label: 'Insurance', href: `${ORIGIN}/about/insurance.html` },
      { label: 'Community Resources', href: `${ORIGIN}/about/community.html` },
      { label: 'Compliance & Claims', href: `${ORIGIN}/about/compliance.html` },
      { label: 'Patient Portal FAQs', href: `${ORIGIN}/about/patient-portal-faqs.html` },
    ],
  },
  { label: 'Services', href: '#services' },
  { label: 'Our Team', href: `${ORIGIN}/team/team.html` },
  { label: 'Locations', href: '#locations' },
  { label: 'Careers', href: `${ORIGIN}/forms/careers.html` },
  { label: 'Contact', href: `${ORIGIN}/forms/contact.html` },
]

export const stats = [
  { value: '40+', label: 'Years serving Williamsburg' },
  { value: '55,000+', label: 'Patients in the ODA family' },
  { value: '365', label: 'Days a year, open until midnight' },
  { value: '24/7', label: 'On-call provider by phone' },
]

export const about = {
  lead:
    'ODA is the leading provider of primary and specialty services in Williamsburg, Brooklyn, providing community-based primary, specialty, dental and behavioral health services that aren’t otherwise available.',
  body: [
    'Founded on the premise that everyone deserves high-quality health care, ODA has been providing comprehensive, patient-centered health care services to underserved populations for over forty years — from 5 easy-to-access community health centers in Brooklyn and 2 seasonal locations in the Catskills.',
    'Recognized by the NCQA as a Level 3 Patient-Centered Medical Home, primary care is coordinated closely with other clinicians for more personalized, effective and efficient care. As a not-for-profit, Federally Qualified Health Center, ODA services are available to all, regardless of ability to pay.',
  ],
  history:
    'Founded by Rabbi Zvi Kestenbaum to ensure the immigrant population of Williamsburg had easy access to high-quality, affordable health care, ODA grew from one facility providing primary and dental care into a network that is today the largest provider of primary and specialty care in the community.',
}

export const pillars = [
  {
    title: 'Dignified & culturally sensitive',
    text: 'Care rendered in a barrier-free, individualized and family-centered environment.',
  },
  {
    title: 'No one turned away',
    text: 'No uninsured individual is denied care if they are unable to pay. Sliding-scale fees by income and family size.',
  },
  {
    title: 'Prevention first',
    text: 'We educate and empower our community to seek preventive and routine care — not only treatment.',
  },
  {
    title: 'Coordinated care',
    text: 'Our team works with each patient’s primary physician to coordinate referrals, testing, prescriptions and follow-up.',
  },
]

export const serviceGroups = [
  {
    id: 'primary',
    title: 'Primary Care',
    icon: 'heart',
    blurb: 'Everyday care for every age, from newborns to grandparents.',
    items: [
      'Pediatrics',
      'Adolescent Medicine',
      'Family Medicine',
      'Internal Medicine',
      'Women’s Health – OB/GYN',
      'Urgent Care / Extended Care',
      'X-Ray Services',
    ],
  },
  {
    id: 'specialty',
    title: 'Specialty Care',
    icon: 'stethoscope',
    blurb: 'Specialists close to home, coordinated with your primary doctor.',
    items: [
      'Cardiology',
      'Endocrinology',
      'Podiatry',
      'Dermatology',
      'Pediatric Neurology',
      'Gastroenterology',
      'OB/GYN & Maternal Fetal Medicine',
      'GYN Oncology',
      'Perinatology',
      'Allergy / Immunology',
      'Pulmonology',
      'Nutrition Counseling',
    ],
  },
  {
    id: 'rehab',
    title: 'Rehab & Therapy',
    icon: 'hand',
    blurb: 'Helping children and adults move, speak and live fully.',
    items: [
      'Physical Therapy',
      'Occupational Therapy',
      'Speech Language Pathology',
      'Pelvic Floor Therapy',
    ],
  },
  {
    id: 'vision',
    title: 'Vision',
    icon: 'eye',
    blurb: 'Complete eye care at the ODA Vision Center.',
    items: [
      'Optometry',
      'Adult & Pediatric Ophthalmology',
      'Behavioral Optometry',
      'Vision Therapy',
    ],
  },
  {
    id: 'dental',
    title: 'Dental',
    icon: 'tooth',
    blurb: 'Gentle dentistry for the whole family.',
    items: ['Adult Dentistry', 'Pediatric Dentistry', 'Endodontics'],
  },
  {
    id: 'behavioral',
    title: 'Behavioral Health',
    icon: 'mind',
    blurb: 'Support for emotional wellbeing and social needs.',
    items: ['Psychiatry', 'Social Work'],
  },
]

export const recognitions = [
  {
    img: '/images/ncqa.jpg',
    title: 'Level 3 Patient-Centered Medical Home',
    text: 'Recognized by the National Committee for Quality Assurance (NCQA).',
    href: 'https://pcmh.ahrq.gov/page/defining-pcmh',
  },
  {
    img: '/images/bridges.jpg',
    title: 'Bridges to Excellence',
    text: 'BTE Medical Home recognition (2011–2013).',
    href: 'https://www.bridgestoexcellence.org/recognition-programs',
  },
  {
    title: 'Social Needs Support',
    text: 'Medicaid members can receive assistance connecting to social needs services.',
    href: `${ORIGIN}/about/community.html`,
  },
]

const DEFAULT_HOURS = 'Sun–Fri · 8AM–8PM'

export const locations = [
  {
    name: 'ODA Wallabout Health Center',
    tag: 'Main center · Open till midnight',
    address: '74 Wallabout Street',
    city: 'Brooklyn, NY 11249',
    phone: '(718) 260-4600',
    fax: '(718) 797-9073',
    hours: 'Daily · Open until Midnight',
    services: ['Primary Care', 'Specialty Care', 'Urgent Care'],
    img: '/images/location-thumbnail-wallabout.jpg',
    href: `${ORIGIN}/locations/oda-wallabout-street.html`,
    region: 'brooklyn',
    featured: true,
  },
  {
    name: 'Park Avenue Health Care Center',
    address: '517 Park Avenue',
    city: 'Brooklyn, NY 11205',
    phone: '(718) 260-4640',
    fax: '(718) 260-4646',
    hours: DEFAULT_HOURS,
    services: ['Primary Care', 'Specialty Care', 'Urgent Care'],
    img: '/images/location-thumbnail-park.jpg',
    href: `${ORIGIN}/locations/park-avenue.html`,
    region: 'brooklyn',
  },
  {
    name: 'ODA Quality Health Center',
    address: '432 Bedford Avenue',
    city: 'Brooklyn, NY 11249',
    phone: '(718) 387-2408',
    fax: '(718) 387-9222',
    hours: DEFAULT_HOURS,
    services: ['Primary Care', 'Specialty Care', 'Urgent Care'],
    img: '/images/location-thumbnail-quality.jpg',
    href: `${ORIGIN}/locations/quality-health-center.html`,
    region: 'brooklyn',
  },
  {
    name: 'ODA Women’s Center',
    address: '58 Walton Street',
    city: 'Brooklyn, NY 11206',
    phone: '(718) 260-4650',
    fax: '(718) 384-3496',
    hours: DEFAULT_HOURS,
    services: ['OB/GYN', 'Maternal Fetal Medicine'],
    img: '/images/location-thumbnail-placeholder.jpg',
    href: `${ORIGIN}/locations/womens-center-walton-st.html`,
    region: 'brooklyn',
  },
  {
    name: 'ODA Dental Center',
    address: '58 Rutledge Street',
    city: 'Brooklyn, NY 11249',
    phone: '(718) 260-4620',
    fax: '(718) 260-4626',
    hours: DEFAULT_HOURS,
    services: ['Adult Dentistry', 'Pediatric Dentistry', 'Endodontics'],
    img: '/images/location-thumbnail-dental.jpg',
    href: `${ORIGIN}/locations/dental-center.html`,
    region: 'brooklyn',
  },
  {
    name: 'ODA Rehabilitation',
    address: '14 Heyward Street',
    city: 'Brooklyn, NY 11249',
    phone: '(718) 260-4660',
    fax: '(718) 260-4609',
    hours: DEFAULT_HOURS,
    services: ['Speech Therapy', 'Occupational Therapy', 'Physical Therapy', 'Pelvic Floor Therapy', 'Social Work'],
    img: '/images/location-thumbnail-heyward.jpg',
    href: `${ORIGIN}/locations/heyward-street.html`,
    region: 'brooklyn',
  },
  {
    name: 'ODA Vision Center',
    address: '18 Heyward Street',
    city: 'Brooklyn, NY 11249',
    phone: '(718) 260-4660',
    fax: '(718) 260-4609',
    hours: DEFAULT_HOURS,
    services: ['Adult & Pediatric Ophthalmology', 'Optometry', 'Behavioral Optometry', 'Vision Therapy'],
    img: '/images/location-thumbnail-vision.jpg',
    href: `${ORIGIN}/locations/vision-center.html`,
    region: 'brooklyn',
  },
  {
    name: 'ODA Pediatric Services — Woodridge',
    tag: 'Seasonal',
    address: '6 Dairyland Road',
    city: 'Woodridge, NY 12789',
    phone: '(845) 434-2060',
    fax: '(845) 434-2020',
    hours: 'Open July & August only',
    services: ['Pediatrics'],
    img: '/images/location-thumbnail-woodridge.jpg',
    href: `${ORIGIN}/locations/woodridge.html`,
    region: 'catskills',
  },
  {
    name: 'ODA Health Care Network at Monticello',
    tag: 'Seasonal',
    address: '60 Jefferson Street',
    city: 'Monticello, NY 12701',
    phone: '(845) 794-5090',
    fax: '(845) 794-5094',
    hours: 'Open July & August only',
    services: ['Primary Care'],
    img: '/images/location-thumbnail-monticello.jpg',
    href: `${ORIGIN}/locations/monticello.html`,
    region: 'catskills',
  },
]

export const insurance = {
  public: ['Medicare', 'Medicaid', 'Family Health Plus', 'Child Health Plus', 'Fidelis', 'Healthfirst', 'Healthplus', 'HIP', 'Healthplex', 'Americhoice', 'Doral', 'MetroPlus Health'],
  commercial: ['Aetna', 'Empire Blue Cross', 'GHI', 'Guardian Healthnet', 'Oxford', 'United Healthcare', 'Guardian Dental', '1199 SEIU', 'Liberty Healthshare', 'Magnacare', 'Molina Healthcare'],
}

export const footerLinks = [
  { label: 'About Us', href: `${ORIGIN}/about/about-us.html` },
  { label: 'Our Services', href: `${ORIGIN}/services/services.html` },
  { label: 'Our Locations', href: `${ORIGIN}/locations/locations.html` },
  { label: 'Our Health Care Team', href: `${ORIGIN}/team/team.html` },
  { label: 'Contact Us', href: `${ORIGIN}/forms/contact.html` },
  { label: 'Careers', href: `${ORIGIN}/forms/careers.html` },
]

export const legal = {
  privacy: `${ORIGIN}/about/compliance.html`,
  ftca:
    'ODA is covered under the Federal Tort Claims Act (FTCA) for actions within the scope of deemed employment, pursuant to 42 U.S.C. 233(g)-(n).',
  ftcaHref: `${ORIGIN}/about/compliance.html#claims`,
}
