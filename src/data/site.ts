import { providers } from './providers';
export const site = {
  name: 'Cardiology Specialists',
  fullName: 'Cardiology Specialists of Orange County',
  tagline: 'Board Certified in Cardiovascular Diseases & Interventional Cardiology',
  rating: { score: 4.88, count: 1662 }, // from the current live website
  // Hero video. 4K + 1080p live on the CDN (bucket melrose-wp-assets). Local copy is the fallback.
  videoCdn: 'https://d216ujrdi95jbi.cloudfront.net',
};

// Menu structure copied from the live website (cardiologyspecialistsoc.com).
// "Services" groups the live site's four service menus (Symptoms, Procedures, Diagnostic Testing, Conditions)
// so the desktop header stays clean; every item and its order is unchanged. The live site's "Home" item is the logo.
export interface MenuItem { label: string; short?: string; href?: string; external?: boolean; children?: MenuItem[] }
const svc = (label: string, slug: string) => ({ label, href: `/services/${slug}` });
export const menu: MenuItem[] = [
  { label: 'About Practice', short: 'About', href: '/about', children: [
    { label: 'In The News', href: '/contents/about/in-the-news' },
    { label: 'Our Mission', href: '/contents/about/our-mission' },
    { label: 'Our Values', href: '/contents/about/our-values' },
    { label: 'Accreditation', href: '/contents/about/accreditation' },
    { label: 'Affiliations', href: '/contents/about/affiliations' },
  ] },
  { label: 'Providers', href: '/providers', children: [
    { label: 'All Providers', href: '/providers' },
    ...providers.map((p) => ({ label: `Dr. ${p.first} ${p.last}`, href: `/providers/${p.slug}` })),
  ] },
  { label: 'Services', href: '/services', children: [
    { label: 'Symptoms', href: '/contents/symptoms', children: [
      svc('Chest Pain', 'chest-pain'), svc('Shortness of Breath', 'shortness-of-breath'), svc('High Blood Pressure', 'high-blood-pressure'),
      svc('Heart Palpitations', 'heart-palpitations'), svc('Leg Pain', 'leg-pain'), svc('Syncope', 'syncope'),
    ] },
    { label: 'Procedures', href: '/contents/procedures', children: [
      svc('Pacer Clinic', 'pacer-clinic'), svc('TAVR', 'tavr'),
      svc('Pacemakers', 'pacemakers'), svc('Cardiac Catheterization', 'cardiac-catheterization'),
      svc('Peripheral Artery Intervention', 'peripheral-artery-intervention'), svc('Venous Ablations', 'venous-ablations'),
    ] },
    { label: 'Diagnostic Testing', href: '/contents/diagnostic-testing', children: [
      svc('Labs and Tests', 'labs-and-tests'),
      svc('Remote Patient Monitoring', 'remote-patient-monitoring'),
      svc('Echocardiogram', 'echocardiogram'), svc('Stress Testing', 'stress-testing'),
      svc('Arterial / Venous Ultrasound', 'arterial-venous-ultrasound'), svc('Arrhythmia Monitoring', 'arrhythmia-monitoring'),
    ] },
    { label: 'Conditions', href: '/contents/conditions', children: [
      svc('Atrial Fibrillation', 'atrial-fibrillation'), svc('Arrhythmia', 'arrhythmia'), svc('Heart Attack', 'heart-attack'),
      svc('Coronary Artery Disease', 'coronary-artery-disease'), svc('Congestive Heart Failure', 'congestive-heart-failure'),
      svc('Varicose Veins', 'varicose-veins'), svc('Heart Murmur', 'heart-murmur'),
    ] },
  ] },
  { label: 'Patient Information', short: 'Patient Info', children: [
    { label: 'Patient Forms', href: '/contents/patient-information/patient-forms' },
    { label: 'Insurance Information', href: '/contents/patient-information/insurance-information' },
    { label: 'Patient Portal', href: 'https://health.eclinicalworks.com/CSOC', external: true },
    { label: 'Make a Payment', href: 'https://pay.balancecollect.com/m/csorangecounty', external: true },
  ] },
  { label: 'Blog', href: '/blog' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
];
// Flat top-level list (used by the footer).
export const navLinks = menu.map((m) => ({ label: m.label, href: m.href ?? m.children![0].href! }));

export interface Location {
  id: string;
  label: string;
  short: string;
  address1: string;
  address2: string;
  phone: string;
  phoneHref: string;
  hours: string;
}

// TODO: confirm opening hours with the practice (the old website does not list them).
const HOURS = 'Mon – Fri · 8:00 AM – 5:00 PM';

export const locations: Location[] = [
  { id: 'santa-ana', label: 'Santa Ana', short: 'Santa Ana', address1: '700 N. Tustin Avenue', address2: 'Santa Ana, CA 92705', phone: '714-245-1444', phoneHref: '+17142451444', hours: HOURS },
  { id: 'newport-von-karman', label: 'Newport Beach', short: 'Von Karman', address1: '4440 Von Karman Ave., Suite 260', address2: 'Newport Beach, CA 92660', phone: '949-753-9150', phoneHref: '+19497539150', hours: HOURS },
  { id: 'newport-superior', label: 'Newport Beach', short: 'Superior Ave.', address1: '520 Superior Ave., Suite 255', address2: 'Newport Beach, CA 92663', phone: '949-706-2903', phoneHref: '+19497062903', hours: HOURS },
];

// Text only on the old website. Add a `logo` path later to show real logo files.
// Put a logo file named <slug>.svg|png|webp|jpg in src/assets/insurance/ and it shows automatically.
export const insurance: { name: string; slug: string }[] = [
  { name: 'Aetna PPO', slug: 'aetna' },
  { name: 'Beech Street PPO', slug: 'beech-street' },
  { name: 'Cigna PPO', slug: 'cigna' },
  { name: 'Coventry', slug: 'coventry' },
  { name: 'Great West', slug: 'great-west' },
  { name: 'PacifiCare', slug: 'pacificare' },
  { name: 'Triwest Healthcare', slug: 'triwest' },
  { name: 'United Healthcare', slug: 'united-healthcare' },
];
