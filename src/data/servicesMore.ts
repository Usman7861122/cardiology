// Builder for the Procedures, Diagnostic Testing and Conditions pages.
// Each service is one compact "Def" (see defsProcedures.ts, defsDiagnostics.ts, defsConditions.ts).
// From a Def this file makes the general page (ServiceContent) and the office pages (LocationVariant).
// Text is written in our own words from the live website's pages and general cardiology knowledge:
// have the physicians review it before launch. Nearby-city lists are our picks: ask the client to review them.
// Photos: licensed Shutterstock images where we have them; grey "Placeholder photo" files elsewhere (swap the file, keep the name).
import type { ServiceContent } from './services';
import type { LocationVariant } from './serviceVariants';
import { locations } from './site';
import { procedureDefs } from './defsProcedures';
import { diagnosticDefs } from './defsDiagnostics';
import { conditionDefs } from './defsConditions';

export type OfficeId = 'santa-ana' | 'newport-von-karman' | 'newport-superior';
export interface OfficeText {
  meta: string; lede: string;
  title: string; text: [string, string];           // "What is it" heading + two paragraphs written for this office
  extra: { q: string; a: string };                  // one extra FAQ for this office
  alts: [string, string, string];                   // alt text for hero, overview, candidates photos of this office
}
export interface Def {
  slug: string; title: string; topic: string; category: 'Procedures' | 'Diagnostic Testing' | 'Conditions';
  h1: string;               // page title on office pages, e.g. "Pacemaker Care"
  metaName: string;         // used in <title>: "<metaName> in Santa Ana, CA | ..."
  metaDesc: string; eyebrow: string; lede: string;
  evalLabel?: string;       // label in the office boxes
  alts: [string, string, string];
  whatIs: { title: string; text: string[]; sub: { title: string; text: string[] } };
  candidates: { title: string; text: string; conditionsTitle: string; conditions: string[]; symptomsTitle: string; symptoms: string[] };
  treatments: { title: string; text: string; cards: { title: string; items?: string[]; blurbs?: { title: string; text: string }[]; note?: string }[] };
  path: { title: string; text: string; steps: { label: string; title: string; text: string; icon: 'visit' | 'ecg' | 'echo' | 'tests' | 'plan' }[] };
  safety: { title: string; text: string; points: string[] };
  faqs: { q: string; a: string }[];
  related: [string, string][];
  only?: OfficeId[];                                   // offered only at these offices
  localOverride?: { title: string; text: string };     // general page "locations" heading when not all offices
  special?: { locationId: string; label: string };
  offices: Partial<Record<OfficeId, OfficeText>>;
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const OFFICES: Record<OfficeId, { slug: string; folder: string; city: string; accent: string; nav: string; eyebrow: string; place: string; name: string; localEyebrow: string; localTitle: string; here: string; tail: string; nearby: string[] }> = {
  'santa-ana': { slug: 'santa-ana', folder: 'santa-ana', city: 'Santa Ana', accent: 'in Santa Ana', nav: 'Santa Ana', eyebrow: 'Santa Ana Office', place: 'Santa Ana, CA', name: 'Santa Ana', localEyebrow: 'Our Santa Ana Office', localTitle: 'Visit our Santa Ana office', here: 'Here is how it goes at our Santa Ana office on N. Tustin Avenue.', tail: 'Our Santa Ana team is ready to see you.', nearby: ['Santa Ana', 'Tustin', 'Orange', 'Garden Grove', 'Costa Mesa', 'Fountain Valley', 'Anaheim', 'Irvine'] },
  'newport-von-karman': { slug: 'newport-beach-von-karman', folder: 'newport-von-karman', city: 'Newport Beach', accent: 'on Von Karman Ave.', nav: 'Newport Beach, Von Karman', eyebrow: 'Newport Beach · Von Karman', place: 'Newport Beach, Von Karman Ave', name: 'Von Karman', localEyebrow: 'Our Von Karman Office', localTitle: 'Visit our Von Karman office in Newport Beach', here: 'Here is how it goes at our Von Karman office in Suite 260.', tail: 'Our Von Karman office in Newport Beach can see you.', nearby: ['Newport Beach', 'Irvine', 'Costa Mesa', 'Corona del Mar', 'Tustin', 'Santa Ana', 'Laguna Beach'] },
  'newport-superior': { slug: 'newport-beach-superior-ave', folder: 'newport-superior', city: 'Newport Beach', accent: 'on Superior Ave.', nav: 'Newport Beach, Superior Ave.', eyebrow: 'Newport Beach · Superior Ave.', place: 'Newport Beach, Superior Ave', name: 'Superior Ave.', localEyebrow: 'Our Superior Ave. Office', localTitle: 'Visit our Superior Ave. office in Newport Beach', here: 'Here is how it goes at our Superior Ave. office in Suite 255.', tail: 'Our Superior Ave. office in Newport Beach can see you.', nearby: ['Newport Beach', 'Costa Mesa', 'Huntington Beach', 'Fountain Valley', 'Corona del Mar', 'Santa Ana', 'Irvine'] },
};
const nearbyAll = ['Santa Ana', 'Newport Beach', 'Irvine', 'Costa Mesa', 'Tustin', 'Orange', 'Fountain Valley', 'Huntington Beach'];
const img = (svc: string, off: string, k: string) => `/images/services/${svc}/${off}/${k}.jpg`;

const defs: Def[] = [...procedureDefs, ...diagnosticDefs, ...conditionDefs];

export const moreServices: ServiceContent[] = defs.map((d) => {
  const only = d.only;
  const offeredAt = only ?? 'all';
  const first = only ? only[0] : 'santa-ana';
  const t = d.offices[first]!;
  return {
    slug: d.slug, title: d.title, topic: d.topic, category: d.category, evalLabel: d.evalLabel,
    metaTitle: only ? `${d.metaName} | Cardiology Specialists of Orange County` : `${d.metaName} in Santa Ana & Newport Beach, CA | Cardiology Specialists of Orange County`,
    metaDescription: d.metaDesc, eyebrow: d.eyebrow, lede: d.lede,
    photos: {
      hero: { src: img(d.slug, 'santa-ana', 'hero'), alt: d.alts[0], position: '50% 40%' },
      overview: { src: img(d.slug, 'newport-von-karman', 'overview'), alt: d.alts[1] },
      candidates: { src: img(d.slug, 'newport-superior', 'candidates'), alt: d.alts[2] },
    },
    whatIs: d.whatIs, candidates: d.candidates,
    local: {
      eyebrow: 'Local Care',
      title: d.localOverride?.title ?? `${d.title} in Santa Ana & Newport Beach`,
      text: d.localOverride?.text ?? 'Choose the office closest to you. Each one can see you for this, and many tests are done in our own practice.',
    },
    treatments: d.treatments, path: d.path, safety: d.safety, faqs: d.faqs,
    related: d.related.map(([label, slug]) => ({ label, href: `/services/${slug}` })),
    offeredAt, specialAt: d.special, nearby: only ? OFFICES[first].nearby : nearbyAll,
  } as ServiceContent;
});

export const moreVariants: Record<string, LocationVariant[]> = {};
for (const d of defs) {
  const list: LocationVariant[] = [];
  for (const id of Object.keys(d.offices) as OfficeId[]) {
    const t = d.offices[id]!;
    const o = OFFICES[id];
    const l = locations.find((x) => x.id === id)!;
    const dir = `/images/services/${d.slug}/${o.folder}`;
    list.push({
      locationId: id, slug: o.slug, city: o.city, h1: { title: d.h1, accent: o.accent },
      navLabel: `${cap(d.topic)} in ${o.nav}`,
      metaTitle: `${d.metaName} in ${o.place} | Cardiology Specialists of Orange County`,
      metaDescription: `${t.meta} Call ${l.phone}.`,
      eyebrow: o.eyebrow, lede: t.lede,
      photos: {
        hero: { src: `${dir}/hero.jpg`, alt: t.alts[0], position: '50% 40%' },
        overview: { src: `${dir}/overview.jpg`, alt: t.alts[1] },
        candidates: { src: `${dir}/candidates.jpg`, alt: t.alts[2] },
      },
      whatIs: { title: t.title, text: t.text, sub: d.whatIs.sub },
      candidates: { title: d.candidates.title, text: `${d.candidates.text} ${o.tail}` },
      local: { eyebrow: o.localEyebrow, title: o.localTitle, text: `This is the office for this page. ${id === 'santa-ana' ? 'Our Newport Beach offices are also open to you if one is closer.' : 'Our other offices are also open to you if one is closer.'}` },
      pathText: `${o.here} ${d.path.text}`,
      faqs: [
        { q: `Where is your ${o.name} office?`, a: `We are at ${l.address1}, ${l.address2}. You can call us at ${l.phone} to book a visit or ask a question.` },
        t.extra,
        ...d.faqs.slice(0, 2),
      ],
      nearby: o.nearby,
    } as LocationVariant);
  }
  moreVariants[d.slug] = list;
}
