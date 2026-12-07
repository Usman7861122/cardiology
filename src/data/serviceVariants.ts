// Office-specific versions of a service page. Each one is written for ONE office:
// its own city, photos, text, FAQs and nearby cities, so the three pages are not duplicates.
// Facts used: office addresses/phones (site.ts) and that ECP therapy is only at Santa Ana.
// Nearby-city lists are our picks: ask the client to review them.
// Shutterstock photo IDs (Standard license, Unlimited plan):
//   santa-ana: hero 2850484459, overview 2480795507, candidates 2848313409
//   newport-von-karman: hero 2546335017, overview 2606639891, candidates 2633403915
//   newport-superior: hero 2710635315, overview 2838222597, candidates 4207487739
import type { Photo } from './services';

export interface LocationVariant {
  locationId: string;      // matches locations[].id in site.ts
  slug: string;            // URL part: /services/<service>/<slug>
  city: string;            // plain city name
  h1: { title: string; accent: string }; // H1 words: white part + red italic part
  navLabel: string;        // short label for links, e.g. "Chest pain in Santa Ana"
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  lede: string;
  photos: { hero: Photo; overview: Photo; candidates: Photo };
  whatIs: { title: string; text: string[]; sub: { title: string; text: string[] } };
  candidates: { title: string; text: string };
  local: { eyebrow: string; title: string; text: string };
  pathText: string;
  faqs: { q: string; a: string }[];
  nearby: string[];
}

const dir = '/images/services/chest-pain';

export const variants: Record<string, LocationVariant[]> = {
  'chest-pain': [
    {
      locationId: 'santa-ana',
      slug: 'santa-ana',
      city: 'Santa Ana',
      h1: { title: 'Chest Pain Care', accent: 'in Santa Ana' },
      navLabel: 'Chest pain in Santa Ana',
      metaTitle: 'Chest Pain Doctor in Santa Ana, CA | Cardiology Specialists of Orange County',
      metaDescription: 'Chest pain care at our Santa Ana office on N. Tustin Avenue: ECG, echocardiogram and stress testing on site, plus ECP therapy for angina. Call 714-245-1444.',
      eyebrow: 'Santa Ana Office',
      lede: 'If chest pain brings you to our Santa Ana office, we start with answers. Testing is done in our own practice, and ongoing angina care is available here too.',
      photos: {
        hero: { src: `${dir}/santa-ana/hero.jpg`, alt: 'A cardiologist talking with a patient about her cardiogram results in a bright clinic', position: '50% 40%' },
        overview: { src: `${dir}/santa-ana/overview.jpg`, alt: 'A technician placing ECG electrodes on a patient before a heart test' },
        candidates: { src: `${dir}/santa-ana/candidates.jpg`, alt: 'A cardiologist in blue gloves holding a model of the heart during a consultation' },
      },
      whatIs: {
        title: 'Not sure why your chest hurts? We can help you find out.',
        text: [
          'A tight chest, a burning feeling or a sharp pain can come from a pulled muscle or from acid reflux. It can also come from the heart. The only way to know is to have it checked.',
          'At our Santa Ana office, you can talk with a cardiologist and have the first tests done in the same practice. That means fewer stops and a clearer picture, sooner.',
        ],
        sub: {
          title: 'What is angina?',
          text: [
            'Angina is chest discomfort that happens when the heart muscle is not getting enough oxygen-rich blood. Many people describe pressure or squeezing that can reach the neck, shoulders, arms, back or jaw.',
            'It is often linked to narrowed heart arteries. Santa Ana is also the office where we offer external counterpulsation (ECP) therapy for patients with chronic stable angina.',
          ],
        },
      },
      candidates: {
        title: 'When chest pain is worth a visit',
        text: 'You do not have to be sure it is your heart before you call. If you have chest discomfort, or any of the signs below, we are glad to take a look.',
      },
      local: {
        eyebrow: 'Our Santa Ana Office',
        title: 'Visit our Santa Ana office',
        text: 'This is the office for this page. Patients from nearby cities visit us here, and our Newport Beach offices are also open to you if one is closer.',
      },
      pathText: 'Your visit in Santa Ana starts with a conversation and moves through our on-site tests. Here is the usual path.',
      faqs: [
        { q: 'Where is your Santa Ana cardiology office?', a: 'We are at 700 N. Tustin Avenue, Santa Ana, CA 92705. You can call us at 714-245-1444 to book a visit or ask a question.' },
        { q: 'Can I get chest pain testing in Santa Ana without going somewhere else?', a: 'Yes. Our on-site labs offer non-invasive tests, such as an electrocardiogram (ECG) and an echocardiogram. If more testing is needed, your cardiologist will explain the next step.' },
        { q: 'Do you offer ECP therapy in Santa Ana?', a: 'Yes. External counterpulsation (ECP) therapy is offered at our Santa Ana office, for patients with chronic stable angina who cannot have other procedures.' },
        { q: 'Is chest pain always a heart problem?', a: 'No. Muscle strain and acid reflux are common causes. Because heart conditions can be serious, any chest pain is worth having checked.' },
      ],
      nearby: ['Santa Ana', 'Tustin', 'Orange', 'Garden Grove', 'Costa Mesa', 'Fountain Valley', 'Anaheim', 'Irvine'],
    },
    {
      locationId: 'newport-von-karman',
      slug: 'newport-beach-von-karman',
      city: 'Newport Beach',
      h1: { title: 'Chest Pain Care', accent: 'on Von Karman Ave.' },
      navLabel: 'Chest pain in Newport Beach, Von Karman',
      metaTitle: 'Chest Pain Doctor in Newport Beach, Von Karman Ave | Cardiology Specialists of Orange County',
      metaDescription: 'Chest pain evaluation at our Von Karman Ave. office in Newport Beach, CA 92660. On-site ECG, echocardiogram and stress testing. Call 949-753-9150.',
      eyebrow: 'Newport Beach · Von Karman',
      lede: 'Our Von Karman office in Newport Beach is a good fit if your day is full. Meet a cardiologist about your chest pain and get your first tests in one place.',
      photos: {
        hero: { src: `${dir}/newport-von-karman/hero.jpg`, alt: 'A smiling cardiologist listening to an older man’s heart with a stethoscope', position: '50% 35%' },
        overview: { src: `${dir}/newport-von-karman/overview.jpg`, alt: 'A man with ECG electrodes on his chest getting ready for a stress test' },
        candidates: { src: `${dir}/newport-von-karman/candidates.jpg`, alt: 'A doctor listening to a patient’s heartbeat in a medical office' },
      },
      whatIs: {
        title: 'Get a clear answer about your chest pain.',
        text: [
          'Chest pain is a symptom, and it has many possible causes. Some are mild, like a strained muscle. Others, like a heart artery problem, need prompt care.',
          'At our Von Karman office, a cardiologist listens to your story, then uses on-site testing to look at how your heart is working. You leave knowing what we found and what comes next.',
        ],
        sub: {
          title: 'Could it be angina?',
          text: [
            'Angina is pressure or tightness in the chest that comes when the heart does not get enough oxygen. It may show up when you climb stairs, hurry, or feel stressed, and ease with rest.',
            'The most common cause is coronary artery disease. A short set of tests can show whether this is the reason, so treatment can start on the right track.',
          ],
        },
      },
      candidates: {
        title: 'Signs it is time to call us',
        text: 'Do not wait to be sure. If you notice chest discomfort, or one of the signs below, it is a good time to have a cardiologist look at it.',
      },
      local: {
        eyebrow: 'Our Von Karman Office',
        title: 'Visit our Von Karman office in Newport Beach',
        text: 'This is the office for this page, in Suite 260. If another location is easier for you, our Santa Ana and Superior Ave. offices can help too.',
      },
      pathText: 'At the Von Karman office the steps are simple: we talk, we test, and then we explain. Here is the usual path.',
      faqs: [
        { q: 'Where is your Von Karman Ave. office?', a: 'It is at 4440 Von Karman Ave., Suite 260, Newport Beach, CA 92660. Call 949-753-9150 to book or to ask a question.' },
        { q: 'What tests can I have at the Von Karman office?', a: 'Our on-site labs offer non-invasive tests. Chest pain care usually starts with an electrocardiogram (ECG), often followed by an echocardiogram. A stress test, nuclear imaging or Holter monitoring can be added if the cause is still unclear.' },
        { q: 'I have angina. Is ECP therapy offered here?', a: 'ECP therapy is offered at our Santa Ana office, 700 N. Tustin Avenue. Your cardiologist can tell you whether it may suit you.' },
        { q: 'Is chest pain always a heart problem?', a: 'No, but it can be. Because it is hard to tell the difference at home, we suggest having any chest pain checked by a doctor.' },
      ],
      nearby: ['Newport Beach', 'Irvine', 'Costa Mesa', 'Corona del Mar', 'Tustin', 'Santa Ana', 'Laguna Beach'],
    },
    {
      locationId: 'newport-superior',
      slug: 'newport-beach-superior-ave',
      city: 'Newport Beach',
      h1: { title: 'Chest Pain Care', accent: 'on Superior Ave.' },
      navLabel: 'Chest pain in Newport Beach, Superior Ave.',
      metaTitle: 'Chest Pain Doctor in Newport Beach, Superior Ave | Cardiology Specialists of Orange County',
      metaDescription: 'Chest pain care at our Superior Ave. office in Newport Beach, CA 92663. On-site ECG, echocardiogram and more. Serving Costa Mesa and nearby. Call 949-706-2903.',
      eyebrow: 'Newport Beach · Superior Ave.',
      lede: 'Our Superior Ave. office brings heart care close to home for patients in Newport Beach and nearby cities. Come in with your chest pain and we will help you find the cause.',
      photos: {
        hero: { src: `${dir}/newport-superior/hero.jpg`, alt: 'A cardiologist in scrubs showing a heart model to a patient at a desk', position: '50% 35%' },
        overview: { src: `${dir}/newport-superior/overview.jpg`, alt: 'A doctor holding a heart model above a desk with patient paperwork' },
        candidates: { src: `${dir}/newport-superior/candidates.jpg`, alt: 'A physician at a desk with a heart model and a stethoscope' },
      },
      whatIs: {
        title: 'Chest pain? Get checked close to home.',
        text: [
          'If you feel chest pain, you want a clear answer from someone you can reach easily. Our Superior Ave. office was set up so patients nearby can see a cardiologist without a long drive.',
          'Here we look at your symptoms and health history first. Then we use on-site, non-invasive testing to learn whether the pain comes from the heart or from something else.',
        ],
        sub: {
          title: 'Understanding angina',
          text: [
            'When the heart muscle is short of oxygen, it can send a warning: pressure, squeezing or heaviness in the chest. That warning is called angina.',
            'It can also be felt in the arms, neck, jaw or back. If it keeps coming back, it is a good reason to book a visit and get tested.',
          ],
        },
      },
      candidates: {
        title: 'When to make an appointment',
        text: 'A short visit can bring peace of mind or an early start on treatment. If any of this sounds like you, give us a call.',
      },
      local: {
        eyebrow: 'Our Superior Ave. Office',
        title: 'Visit our Superior Ave. office in Newport Beach',
        text: 'This is the office for this page, in Suite 255. Our Von Karman and Santa Ana offices are also open to you if one suits your day better.',
      },
      pathText: 'Care at the Superior Ave. office moves from a talk, to testing, to a plan. Here is the usual path.',
      faqs: [
        { q: 'Where is your Superior Ave. office?', a: 'We are at 520 Superior Ave., Suite 255, Newport Beach, CA 92663. The phone number is 949-706-2903.' },
        { q: 'Do you see patients from Costa Mesa and Huntington Beach?', a: 'Yes. We welcome patients from Newport Beach, the nearby cities and across Orange County.' },
        { q: 'Can I be tested for chest pain at this office?', a: 'Yes. We offer non-invasive testing in our own practice, usually starting with an ECG and often an echocardiogram. If the cause is still unclear, we may add other tests.' },
        { q: 'Where can I have ECP therapy?', a: 'External counterpulsation (ECP) is offered at our Santa Ana office, 700 N. Tustin Avenue, for patients with chronic stable angina who cannot have other procedures.' },
      ],
      nearby: ['Newport Beach', 'Costa Mesa', 'Huntington Beach', 'Fountain Valley', 'Corona del Mar', 'Santa Ana', 'Irvine'],
    },
  ],
};

import { symptomVariants } from './serviceVariantsSymptoms';
Object.assign(variants, symptomVariants);
import { moreVariants } from './servicesMore';
Object.assign(variants, moreVariants);

export const getVariants = (serviceSlug: string) => variants[serviceSlug] ?? [];
export const getVariant = (serviceSlug: string, locationId: string) => getVariants(serviceSlug).find((v) => v.locationId === locationId);
export const variantHref = (serviceSlug: string, v: LocationVariant) => `/services/${serviceSlug}/${v.slug}`;
