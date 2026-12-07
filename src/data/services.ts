// One entry per service page. The page file only maps this data to sections.
// Text is written in our own words from the live website's page: have the physicians review it before launch.
// IMAGES: licensed Shutterstock photos (Standard license, Unlimited plan). Files are in public/images/services/<slug>/.
// Shutterstock IDs: hero 2680658965, diagnosis 2384634715, treatment 2132278373.

export interface Photo { src: string; alt: string; position?: string }
export interface ServiceContent {
  slug: string;
  title: string;            // topic name, e.g. "Chest Pain"
  evalLabel?: string;       // optional label for the office boxes (default: "<topic> evaluation")
  topic?: string;           // same topic in sentence case for mid-sentence use, e.g. "chest pain"
  category: string;         // Symptoms | Procedures | Diagnostic Testing | Conditions
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  lede: string;
  photos: { hero: Photo; overview: Photo; candidates: Photo };
  whatIs: { title: string; text: string[]; sub: { title: string; text: string[] } };
  candidates: { title: string; text: string; conditionsTitle: string; conditions: string[]; symptomsTitle: string; symptoms: string[] };
  local: { eyebrow: string; title: string; text: string };
  treatments: { title: string; text: string; cards: { title: string; items?: string[]; blurbs?: { title: string; text: string }[]; note?: string; locationId?: string }[] };
  path: { title: string; text: string; steps: { label: string; title: string; text: string; icon: 'visit' | 'ecg' | 'echo' | 'tests' | 'plan' }[] };
  safety: { title: string; text: string; points: string[] };
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
  /** Offices where this service is offered. 'all' = every office. */
  offeredAt: 'all' | string[];
  /** Id of the office with a special extra (shown as a badge on its card). */
  specialAt?: { locationId: string; label: string };
  nearby: string[];         // nearby cities (ask the client to review)
}

export const services: ServiceContent[] = [
  {
    slug: 'chest-pain',
    title: 'Chest Pain',
    topic: 'chest pain',
    category: 'Symptoms',
    metaTitle: 'Chest Pain Evaluation in Santa Ana & Newport Beach, CA | Cardiology Specialists of Orange County',
    metaDescription: 'Board certified cardiologists find the cause of chest pain and treat it. On-site testing at our Santa Ana and Newport Beach offices. Call or book online.',
    eyebrow: 'Symptom Care',
    lede: 'Chest pain has many causes. Most are minor, but some are not. Our cardiologists find out what is behind yours and treat it.',
    photos: {
      hero: { src: '/images/services/chest-pain/hero.jpg', alt: 'A smiling doctor resting a hand on a patient’s shoulder', position: '50% 40%' },
      overview: { src: '/images/services/chest-pain/diagnosis.jpg', alt: 'A doctor performing a heart ultrasound on a smiling patient' },
      candidates: { src: '/images/services/chest-pain/treatment.jpg', alt: 'A physician showing a patient a heart image on a tablet' },
    },
    whatIs: {
      title: 'What could be causing your chest pain?',
      text: [
        'Chest pain is often caused by something simple, like a strained chest muscle or acid reflux. It can also be a sign of a heart problem, and heart problems can be serious.',
        'It is hard to tell the difference on your own, so any chest pain is worth discussing with a doctor. Our offices have on-site labs, so testing can be done in our own practice.',
      ],
      sub: {
        title: 'What is angina?',
        text: [
          'Angina is a symptom, not a disease. It happens when the heart muscle does not get enough oxygen. Many people feel pressure or squeezing in the chest that can spread to the neck, back, shoulders, arms or jaw.',
          'The most common cause is coronary artery disease, where the arteries that feed the heart become narrow. Coronary microvascular disease, which affects the heart’s smallest arteries, can also cause angina.',
        ],
      },
    },
    candidates: {
      title: 'When to have chest pain checked',
      text: 'You do not need to be sure it is your heart. If you have chest pain, or one of the signs below, a cardiologist can help find the cause.',
      conditionsTitle: 'What we look for',
      conditions: ['Angina', 'Coronary artery disease', 'Coronary microvascular disease', 'Other causes, such as muscle strain or acid reflux'],
      symptomsTitle: 'Common signs',
      symptoms: ['Pressure or squeezing in the chest', 'Pain that spreads to the neck, back, shoulders, arms or jaw', 'Dizziness', 'Shortness of breath', 'Cold sweats', 'Nausea'],
    },
    local: {
      eyebrow: 'Local Care',
      title: 'Chest pain care in Santa Ana & Newport Beach',
      text: 'Choose the office closest to you. Each one can evaluate chest pain, and testing is done in our own practice.',
    },
    treatments: {
      title: 'Treatment options for chest pain',
      text: 'Treatment depends on the cause. Your cardiologist builds a plan around your test results and your health.',
      cards: [
        { title: 'Lifestyle', items: ['Weight loss', 'Healthy lifestyle changes'] },
        { title: 'Medicines', items: ['Medicines that relax the arteries', 'Aspirin', 'Blood thinners', 'ACE inhibitors', 'Angiotensin II receptor blockers', 'Beta-blockers', 'Calcium channel blockers', 'Cholesterol-lowering medicines', 'Digitalis preparations', 'Diuretics', 'Vasodilators'] },
        { title: 'Procedures', blurbs: [
          { title: 'Balloon angioplasty', text: 'Opens a narrowed artery so blood can flow more freely.' },
          { title: 'Atherectomy', text: 'Removes plaque that has built up in a narrowed artery.' },
        ] },
        { title: 'ECP therapy', note: 'External counterpulsation (ECP) is for patients with chronic stable angina who cannot have other procedures.', locationId: 'santa-ana' },
      ],
    },
    path: {
      title: 'How we find the cause',
      text: 'Our on-site labs offer non-invasive tests, so we can start looking for answers in our own offices. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We talk about your symptoms and your health history.', icon: 'visit' },
        { label: 'Step 2', title: 'Electrocardiogram (ECG)', text: 'Usually the first test. It records the electrical activity of your heart.', icon: 'ecg' },
        { label: 'Step 3', title: 'Echocardiogram', text: 'An ultrasound that shows how your heart looks and moves.', icon: 'echo' },
        { label: 'If needed', title: 'More testing', text: 'If the cause is still unclear, we may add a stress test, nuclear imaging or Holter monitoring.', icon: 'tests' },
        { label: 'Step 4', title: 'Your treatment plan', text: 'We explain what we found and the treatment that fits the cause.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call 911',
      text: 'Chest pain can be an emergency. Do not wait for an appointment if you have any of these.',
      points: ['Sudden, severe or crushing chest pain', 'Chest pain with trouble breathing', 'Chest pain with cold sweats, nausea or fainting', 'Do not drive yourself. Call 911.'],
    },
    faqs: [
      { q: 'Is chest pain always a heart problem?', a: 'No. Muscle strain and acid reflux are common causes. But because heart conditions can be serious, chest pain should always be checked by a doctor.' },
      { q: 'What is the first test for chest pain?', a: 'Usually an electrocardiogram (ECG), often followed by an echocardiogram. If the cause is still unclear, we may add a stress test, nuclear imaging or Holter monitoring.' },
      { q: 'Do you do the testing in your offices?', a: 'Yes. Our on-site labs offer non-invasive testing, so many tests can be done in our own practice.' },
      { q: 'Which office offers ECP therapy?', a: 'External counterpulsation therapy is offered at our Santa Ana office, for patients with chronic stable angina who cannot have other procedures.' },
    ],
    related: [
      { label: 'Shortness of Breath', href: '/services/shortness-of-breath' },
      { label: 'Heart Palpitations', href: '/services/heart-palpitations' },
      { label: 'High Blood Pressure', href: '/services/high-blood-pressure' },
      { label: 'Echocardiogram', href: '/services/echocardiogram' },
      { label: 'Stress Testing', href: '/services/stress-testing' },
      { label: 'Coronary Artery Disease', href: '/services/coronary-artery-disease' },
    ],
    offeredAt: 'all',
    specialAt: { locationId: 'santa-ana', label: 'ECP therapy' },
    nearby: ['Santa Ana', 'Newport Beach', 'Irvine', 'Costa Mesa', 'Tustin', 'Orange', 'Fountain Valley', 'Huntington Beach'],
  },
];

import { symptomServices } from './servicesSymptoms';
services.push(...symptomServices);
import { moreServices } from './servicesMore';
services.push(...moreServices);

export const getService = (slug: string) => services.find((s) => s.slug === slug);
