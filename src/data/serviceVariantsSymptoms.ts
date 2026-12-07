// Office versions of the symptom pages. Each one is written for ONE office (own text, FAQs, photos, nearby cities).
// Shared parts (city, address question, meta pattern, links) are filled in by mk() below.
// Nearby-city lists are our picks: ask the client to review them.
// Shutterstock IDs (Standard license, Unlimited plan), hero / overview / candidates:
//  shortness-of-breath  santa-ana 2783300741 2846831381 2783302393 | von-karman 4225743177 2369034997 2789837285 | superior 2497863695 4235292737 4225747707
//  high-blood-pressure  santa-ana 2694536709 2278302857 2687886145 | von-karman 4230421381 2741817549 2764537269 | superior 2477614777 2529762777 2765987209
//  heart-palpitations   santa-ana 2480796513 2463695307 2186568763 | von-karman 2282861355 2437790091 2185380375 | superior 2390390789 2494845937 2120921894
//  leg-pain             santa-ana 1897986304 2191405457 2693028373 | von-karman 2506770521 2149200853 2670653267 | superior 2732506737 2356342063 2647747243
//  syncope              santa-ana 2265724423 160643759 2279321845 | von-karman 1676843800 2234975283 2266681755 | superior 2250739941 2283877455 2265724431
import type { LocationVariant } from './serviceVariants';
import { locations } from './site';

type OfficeId = 'santa-ana' | 'newport-von-karman' | 'newport-superior';
const OFFICES: Record<OfficeId, { slug: string; folder: string; city: string; accent: string; nav: string; eyebrow: string; place: string; name: string; localEyebrow: string; localTitle: string; nearby: string[] }> = {
  'santa-ana': { slug: 'santa-ana', folder: 'santa-ana', city: 'Santa Ana', accent: 'in Santa Ana', nav: 'Santa Ana', eyebrow: 'Santa Ana Office', place: 'Santa Ana, CA', name: 'Santa Ana', localEyebrow: 'Our Santa Ana Office', localTitle: 'Visit our Santa Ana office', nearby: ['Santa Ana', 'Tustin', 'Orange', 'Garden Grove', 'Costa Mesa', 'Fountain Valley', 'Anaheim', 'Irvine'] },
  'newport-von-karman': { slug: 'newport-beach-von-karman', folder: 'newport-von-karman', city: 'Newport Beach', accent: 'on Von Karman Ave.', nav: 'Newport Beach, Von Karman', eyebrow: 'Newport Beach · Von Karman', place: 'Newport Beach, Von Karman Ave', name: 'Von Karman', localEyebrow: 'Our Von Karman Office', localTitle: 'Visit our Von Karman office in Newport Beach', nearby: ['Newport Beach', 'Irvine', 'Costa Mesa', 'Corona del Mar', 'Tustin', 'Santa Ana', 'Laguna Beach'] },
  'newport-superior': { slug: 'newport-beach-superior-ave', folder: 'newport-superior', city: 'Newport Beach', accent: 'on Superior Ave.', nav: 'Newport Beach, Superior Ave.', eyebrow: 'Newport Beach · Superior Ave.', place: 'Newport Beach, Superior Ave', name: 'Superior Ave.', localEyebrow: 'Our Superior Ave. Office', localTitle: 'Visit our Superior Ave. office in Newport Beach', nearby: ['Newport Beach', 'Costa Mesa', 'Huntington Beach', 'Fountain Valley', 'Corona del Mar', 'Santa Ana', 'Irvine'] },
};

interface Svc { slug: string; h1: string; meta: string; kind: string; topic: string }
interface Data {
  meta: string; lede: string; alts: [string, string, string]; pos?: string;
  whatIs: { title: string; text: [string, string]; sub: { title: string; text: [string, string] } };
  candidates: { title: string; text: string };
  localText: string; pathText: string;
  faqs: { q: string; a: string }[];
}
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

function mk(svc: Svc, id: OfficeId, d: Data): LocationVariant {
  const o = OFFICES[id];
  const l = locations.find((x) => x.id === id)!;
  const dir = `/images/services/${svc.slug}/${o.folder}`;
  const isSA = id === 'santa-ana';
  return {
    locationId: id, slug: o.slug, city: o.city, h1: { title: `${svc.h1} Care`, accent: o.accent },
    navLabel: `${cap(svc.topic)} in ${o.nav}`,
    metaTitle: `${svc.meta} ${svc.kind} in ${o.place} | Cardiology Specialists of Orange County`,
    metaDescription: `${d.meta} Call ${l.phone}.`,
    eyebrow: o.eyebrow, lede: d.lede,
    photos: {
      hero: { src: `${dir}/hero.jpg`, alt: d.alts[0], position: d.pos ?? '50% 40%' },
      overview: { src: `${dir}/overview.jpg`, alt: d.alts[1] },
      candidates: { src: `${dir}/candidates.jpg`, alt: d.alts[2] },
    },
    whatIs: d.whatIs, candidates: d.candidates,
    local: { eyebrow: o.localEyebrow, title: o.localTitle, text: d.localText },
    pathText: d.pathText,
    faqs: [
      { q: `Where is your ${isSA ? 'Santa Ana' : o.name} office?`, a: `We are at ${l.address1}, ${l.address2}. You can call us at ${l.phone} to book a visit or ask a question.` },
      ...d.faqs,
    ],
    nearby: o.nearby,
  };
}

const SOB: Svc = { slug: 'shortness-of-breath', h1: 'Shortness of Breath', meta: 'Shortness of Breath', kind: 'Doctor', topic: 'shortness of breath' };
const HBP: Svc = { slug: 'high-blood-pressure', h1: 'High Blood Pressure', meta: 'High Blood Pressure', kind: 'Specialist', topic: 'high blood pressure' };
const PAL: Svc = { slug: 'heart-palpitations', h1: 'Heart Palpitations', meta: 'Heart Palpitations', kind: 'Doctor', topic: 'heart palpitations' };
const LEG: Svc = { slug: 'leg-pain', h1: 'Leg Pain', meta: 'Leg Pain', kind: 'Doctor', topic: 'leg pain' };
const SYN: Svc = { slug: 'syncope', h1: 'Fainting', meta: 'Fainting (Syncope)', kind: 'Evaluation', topic: 'fainting' };

export const symptomVariants: Record<string, LocationVariant[]> = {
  // ───────────── Shortness of breath
  'shortness-of-breath': [
    mk(SOB, 'santa-ana', {
      meta: 'Shortness of breath care at our Santa Ana office on N. Tustin Avenue, with EKG, echocardiogram and stress testing on site.',
      lede: 'If you get out of breath more than you should, our Santa Ana office can help you learn why. We look at your heart first, with tests done in our own practice.',
      alts: ['A doctor talking with a patient at a desk in a bright clinic', 'A doctor listening to a patient’s breathing with a stethoscope', 'A nurse speaking with an older woman who is holding her chest'],
      whatIs: {
        title: 'Out of breath? Let us find out why.',
        text: ['Breathlessness is a feeling many people get after a hard climb or on a hot day. It is different when it shows up during normal days, or keeps getting worse.', 'At our Santa Ana office, a cardiologist asks about your symptoms and your history, then checks whether your heart is involved.'],
        sub: { title: 'What is dyspnea?', text: ['Dyspnea is the medical word for a sense of not getting enough air when you breathe in. It can feel like tightness, air hunger or suffocation.', 'It may come from the heart, the lungs, anemia or anxiety. Our job is to rule the heart in or out.'] },
      },
      candidates: { title: 'When breathlessness is worth a visit', text: 'You do not need a diagnosis to call. If any of this sounds familiar, our Santa Ana team is ready to help.' },
      localText: 'This is the office for this page. Our Newport Beach offices are also open to you if one is closer.',
      pathText: 'Your Santa Ana visit starts with a talk and moves through our on-site tests. Here is the usual path.',
      faqs: [
        { q: 'Can I have heart tests at the Santa Ana office?', a: 'Yes. Most cardiovascular tests are done on site, such as an EKG and an echocardiogram, so you do not need to go elsewhere for the first steps.' },
        { q: 'What should I tell the doctor?', a: 'Tell us when the breathlessness started, what makes it better or worse, and about any swelling in your legs. Also share your family history and the medicines you take.' },
        { q: 'When should I go to the emergency room?', a: 'Go right away if you are severely short of breath, or if it comes with chest pain, feeling faint or a change in how clearly you think.' },
      ],
    }),
    mk(SOB, 'newport-von-karman', {
      meta: 'Shortness of breath evaluation at our Von Karman Ave. office in Newport Beach, CA 92660, with on-site heart testing.',
      lede: 'Breathless on the stairs, or while you are working? Our Von Karman office in Newport Beach checks whether your heart is the cause.',
      alts: ['A doctor listening to a patient’s breathing in a bright clinic room', 'A doctor checking a patient’s heartbeat with a stethoscope', 'A woman holding her chest while talking with a doctor'],
      whatIs: {
        title: 'Get to the bottom of your breathlessness.',
        text: ['Feeling short of breath during a busy day is easy to ignore. But when it comes back, it is worth asking why.', 'Our Von Karman office looks at the heart first, using a visit, an exam and tests done in our own practice.'],
        sub: { title: 'Heart or lungs?', text: ['A weak or irregular heart can leave you breathless. So can asthma, COPD, pneumonia or low iron in the blood.', 'Tests such as an EKG and an echocardiogram help us see which one it is.'] },
      },
      candidates: { title: 'Signs it is time to book', text: 'If you notice any of these, set up a visit. Early answers make a plan easier.' },
      localText: 'This is the office for this page, in Suite 260. Our Santa Ana and Superior Ave. offices are also open to you.',
      pathText: 'At the Von Karman office the steps are simple: we talk, we test, we explain. Here is the usual path.',
      faqs: [
        { q: 'What will the doctor check?', a: 'We ask about your symptoms and history, do a physical exam and lab work, and may add an EKG, a stress test or an echocardiogram.' },
        { q: 'Is swelling in my legs related?', a: 'It can be. Swollen legs or ankles, or trouble breathing when lying down, may point to congestive heart failure, so please mention them.' },
        { q: 'Can I book by phone?', a: `Yes. Call the Von Karman office at 949-753-9150, or request an appointment online.` },
      ],
    }),
    mk(SOB, 'newport-superior', {
      meta: 'Shortness of breath care at our Superior Ave. office in Newport Beach, CA 92663. Tests are done on site.',
      lede: 'Our Superior Ave. office in Newport Beach helps you find out why you are short of breath. We check the heart with tests done close to home.',
      alts: ['A doctor explaining medicine to an older woman at home', 'A doctor examining a patient’s back with a stethoscope', 'A doctor with a stethoscope speaking with a patient'],
      whatIs: {
        title: 'Breathless? Get checked close to home.',
        text: ['When breathing feels harder than it should, you want clear answers without a long trip. Our Superior Ave. office is here for that.', 'We look at your symptoms and history first, then use tests to see whether the heart is involved.'],
        sub: { title: 'Why might it happen?', text: ['Some causes are simple, such as heat or hard exercise. Others, such as heart failure, a heart rhythm problem or a lung condition, need care.', 'A pulmonary embolism, which is a clot in the lungs, can also cause sudden breathlessness and is an emergency.'] },
      },
      candidates: { title: 'When to make an appointment', text: 'A short visit can bring peace of mind or an early start on treatment. If this sounds like you, call us.' },
      localText: 'This is the office for this page, in Suite 255. Our Von Karman and Santa Ana offices are also open to you.',
      pathText: 'Care at the Superior Ave. office moves from a talk, to tests, to a plan. Here is the usual path.',
      faqs: [
        { q: 'Do you do testing at the Superior Ave. office?', a: 'Our practice performs most cardiovascular tests on site. Your cardiologist will explain which tests you need and where they are done.' },
        { q: 'Can breathlessness be a sign of heart failure?', a: 'It can. Breathlessness with swelling in the legs or ankles, or trouble breathing when lying down, is a good reason to book a visit.' },
        { q: 'What if it turns out not to be my heart?', a: 'That is still a useful answer. We explain what we found, so you know what to do next.' },
      ],
    }),
  ],

  // ───────────── High blood pressure
  'high-blood-pressure': [
    mk(HBP, 'santa-ana', {
      meta: 'High blood pressure care at our Santa Ana office: medicine, lifestyle plans and monitoring with on-site testing.',
      lede: 'High blood pressure rarely feels like anything. Our Santa Ana office helps you find out where you stand, and keep your numbers under control.',
      alts: ['A smiling doctor checking an older woman’s blood pressure', 'A nurse measuring an older man’s blood pressure', 'A doctor’s hands using a blood pressure monitor on a patient'], pos: '50% 35%',
      whatIs: {
        title: 'A quiet problem that deserves a check.',
        text: ['Many people with high blood pressure feel perfectly fine. That is why it is called the silent killer, and why a regular check matters.', 'At our Santa Ana office, we measure your pressure, look at your heart, and build a plan with you.'],
        sub: { title: 'What is essential hypertension?', text: ['It is the name for pressure that stays high with no clear cause. Another type, secondary hypertension, is linked to another condition or a substance.', 'Either way, steady pressure on the artery walls can lead to plaque and narrowed arteries over time.'] },
      },
      candidates: { title: 'Who should book a blood pressure visit', text: 'If you have a risk factor, or just want to know your numbers, our Santa Ana team can help.' },
      localText: 'This is the office for this page. Our Newport Beach offices are also open to you if one is closer.',
      pathText: 'Your Santa Ana visit checks your numbers, your heart and your daily habits. Here is the usual path.',
      faqs: [
        { q: 'Do I need medicine?', a: 'Most plans use medicine along with lifestyle changes. Your cardiologist decides what fits you and checks that it works.' },
        { q: 'What lifestyle changes help?', a: 'Managing stress, keeping a healthy weight, eating a high-fiber, low-fat diet with fruits and vegetables, and exercising regularly.' },
        { q: 'Can you follow my pressure over time?', a: 'Yes. We use tools such as ambulatory monitors, echocardiograms and electrocardiograms to monitor patients.' },
      ],
    }),
    mk(HBP, 'newport-von-karman', {
      meta: 'High blood pressure care at our Von Karman Ave. office in Newport Beach, CA 92660, with testing and monitoring on site.',
      lede: 'Our Von Karman office in Newport Beach makes it easier to stay on top of your blood pressure, with a plan that fits a busy life.',
      alts: ['A doctor measuring a patient’s blood pressure', 'A smiling nurse taking an older woman’s blood pressure', 'A doctor checking an older man’s blood pressure'],
      whatIs: {
        title: 'Know your numbers, protect your heart.',
        text: ['High blood pressure puts steady strain on your heart and arteries. About one in three American adults is at risk of heart disease and stroke from it.', 'At our Von Karman office, a cardiologist checks your pressure and your heart, then sets up care you can keep up with.'],
        sub: { title: 'What can it lead to?', text: ['Without treatment, high pressure raises the chance of stroke, aneurysm, heart rhythm problems, heart attack, kidney disease and heart failure.', 'Treatment lowers these risks, and early treatment helps the most.'] },
      },
      candidates: { title: 'Signs and risks to note', text: 'Headaches, tiredness or a family history are good reasons to book. So are the risk factors below.' },
      localText: 'This is the office for this page, in Suite 260. Our Santa Ana and Superior Ave. offices are also open to you.',
      pathText: 'At the Von Karman office we check, test and then plan with you. Here is the usual path.',
      faqs: [
        { q: 'Are smoking and sleep apnea linked to high blood pressure?', a: 'Yes. Smoking, sleep apnea, being overweight, being over 65, stress, little exercise and a diet high in salt are all risk factors.' },
        { q: 'What does the monitoring involve?', a: 'It can include an ambulatory monitor you wear, an echocardiogram and an electrocardiogram. Your cardiologist tells you what you need.' },
        { q: 'Can another condition raise my pressure?', a: 'Yes. Thyroid or kidney disorders and some medicines can. When we find one, treating it can help.' },
      ],
    }),
    mk(HBP, 'newport-superior', {
      meta: 'High blood pressure care at our Superior Ave. office in Newport Beach, CA 92663: medicine, lifestyle plans and monitoring.',
      lede: 'Our Superior Ave. office in Newport Beach brings blood pressure care close to home, from first check to long-term follow-up.',
      alts: ['A doctor’s hands checking blood pressure on a patient’s arm', 'A doctor taking a young patient’s blood pressure', 'A nurse measuring an older patient’s blood pressure'], pos: '50% 45%',
      whatIs: {
        title: 'Blood pressure care close to home.',
        text: ['Controlling blood pressure is a long game. Having an office nearby makes it easier to keep your visits.', 'At our Superior Ave. office, we measure your pressure, check your heart, and adjust your plan as things change.'],
        sub: { title: 'Why treat it early?', text: ['High blood pressure can quietly narrow arteries over the years. Treating it early protects the heart, the brain and the kidneys.', 'Plans often mix medicine with habits like exercise and a lighter, high-fiber diet.'] },
      },
      candidates: { title: 'When to make an appointment', text: 'If you have headaches, feel tired, or have a family history, a check can bring clarity.' },
      localText: 'This is the office for this page, in Suite 255. Our Von Karman and Santa Ana offices are also open to you.',
      pathText: 'Care at the Superior Ave. office moves from a check, to testing, to a plan. Here is the usual path.',
      faqs: [
        { q: 'How often will I need to come in?', a: 'It depends on your numbers and your plan. Your cardiologist will tell you how often to follow up.' },
        { q: 'Does stress affect blood pressure?', a: 'Stress and a sedentary lifestyle can contribute. Stress management is a part of many treatment plans.' },
        { q: 'Is a lower-salt diet enough?', a: 'Diet helps, but most plans combine several steps, including medicine, weight management and exercise.' },
      ],
    }),
  ],

  // ───────────── Heart palpitations
  'heart-palpitations': [
    mk(PAL, 'santa-ana', {
      meta: 'Heart palpitations evaluation at our Santa Ana office: EKG, Holter monitoring and more, with testing on site.',
      lede: 'A racing or pounding heartbeat can be unsettling. Our Santa Ana office finds the cause, using rhythm tests we do in our own practice.',
      alts: ['A technician attaching heart monitor leads to a patient', 'A nurse checking a patient’s pulse at the wrist', 'A woman with her hand on her chest, feeling her heartbeat'],
      whatIs: {
        title: 'Feel your heart racing? Let us look.',
        text: ['Palpitations are a sense that your heart is fast, pounding or fluttering. You may feel them in the chest, throat or neck.', 'Our Santa Ana cardiologists use your history and heart tests to learn what is behind them.'],
        sub: { title: 'Common triggers', text: ['Caffeine, nicotine, stress and anxiety are common. So are exercise, some medicines and hormone changes.', 'Sometimes the trigger is an overactive thyroid, a potassium change or a heart condition, which is why a check helps.'] },
      },
      candidates: { title: 'When a racing heart is worth a visit', text: 'One quick flutter may be fine. If it keeps coming back, our Santa Ana team is here.' },
      localText: 'This is the office for this page. Our Newport Beach offices are also open to you if one is closer.',
      pathText: 'Your Santa Ana visit moves from a talk to rhythm tests. Here is the usual path.',
      faqs: [
        { q: 'What will you ask me?', a: 'We review your symptoms, your own and your family’s medical history, and your medicines and supplements, then do a physical exam.' },
        { q: 'What if my palpitations come and go?', a: 'We can use Holter monitoring or an event recorder to catch episodes over time.' },
        { q: 'When is it an emergency?', a: 'Call 911 if palpitations come with shortness of breath, chest pain, fainting, dizziness or unusual sweating.' },
      ],
    }),
    mk(PAL, 'newport-von-karman', {
      meta: 'Heart palpitations evaluation at our Von Karman Ave. office in Newport Beach, CA 92660, with EKG and rhythm monitoring.',
      lede: 'Heart racing in the middle of your day? Our Von Karman office in Newport Beach checks your heart rhythm and explains what we find.',
      alts: ['A cardiologist placing a heart monitor on a patient’s chest', 'A doctor checking a patient’s pulse at the wrist', 'A woman holding her hand to her chest'],
      whatIs: {
        title: 'Answers for a racing or pounding heart.',
        text: ['Palpitations can show up at your desk, in the car or in bed. They are often harmless, but you should not have to guess.', 'At our Von Karman office, we pair a clear conversation with tests that look at your heart rhythm.'],
        sub: { title: 'What can cause them?', text: ['Stress, caffeine, nicotine and certain medicines are frequent causes. Menopause, pregnancy and thyroid problems can also play a part.', 'Less often, palpitations come from heart disease or a valve problem, so we check.'] },
      },
      candidates: { title: 'Signs it is time to call us', text: 'If episodes happen often or seem to be getting worse, set up a visit.' },
      localText: 'This is the office for this page, in Suite 260. Our Santa Ana and Superior Ave. offices are also open to you.',
      pathText: 'At the Von Karman office we talk, we record your rhythm, and we explain. Here is the usual path.',
      faqs: [
        { q: 'Which tests might I have?', a: 'An EKG is common. We may add stress testing, an echocardiogram, Holter monitoring or event recording.' },
        { q: 'Can caffeine really cause palpitations?', a: 'Yes. Caffeine, nicotine and stress are everyday triggers. We will talk about them if they apply to you.' },
        { q: 'Do I have to stop exercising?', a: 'Exercise can trigger palpitations, but that does not mean you must stop. Ask your cardiologist what is right for you.' },
      ],
    }),
    mk(PAL, 'newport-superior', {
      meta: 'Heart palpitations care at our Superior Ave. office in Newport Beach, CA 92663, with heart testing done on site.',
      lede: 'Our Superior Ave. office in Newport Beach helps you understand a fast or pounding heartbeat, with heart tests close to home.',
      alts: ['A woman wearing a small heart monitor on her chest', 'A nurse taking a patient’s pulse', 'A person wearing a portable heart monitor and blood pressure cuff'],
      whatIs: {
        title: 'A fast heartbeat, explained.',
        text: ['Feeling your own heartbeat can be worrying. Knowing the cause often makes it easier to live with, or to treat.', 'At our Superior Ave. office we look at your history, your medicines and your heart rhythm.'],
        sub: { title: 'Why might your heart race?', text: ['Anxiety, depression, caffeine and some medicines can do it. Low oxygen in the blood and changes in potassium can too.', 'We also look for heart conditions, since those need proper care.'] },
      },
      candidates: { title: 'When to make an appointment', text: 'If your heart races often, or you notice other symptoms with it, give us a call.' },
      localText: 'This is the office for this page, in Suite 255. Our Von Karman and Santa Ana offices are also open to you.',
      pathText: 'Care at the Superior Ave. office moves from a review, to rhythm tests, to a plan. Here is the usual path.',
      faqs: [
        { q: 'Should I bring my supplements?', a: 'Yes. Please bring a list of your medicines and supplements, since some can cause palpitations.' },
        { q: 'Is it normal for my heart to race during exercise?', a: 'A faster heartbeat during exercise is normal. If it feels odd, stays fast, or comes with other symptoms, have it checked.' },
        { q: 'What does event recording do?', a: 'An event recorder captures your heart rhythm when you feel symptoms, so we can see what is happening in the moment.' },
      ],
    }),
  ],

  // ───────────── Leg pain
  'leg-pain': [
    mk(LEG, 'santa-ana', {
      meta: 'Leg pain and circulation care at our Santa Ana office: PAD, varicose veins and DVT, with minimally invasive treatment.',
      lede: 'Leg pain that comes from poor circulation can be treated. Our Santa Ana office checks your veins and arteries and explains your options.',
      alts: ['A doctor performing a leg ultrasound in a clinic', 'A doctor in blue gloves examining a patient’s leg veins', 'A woman holding her calf in pain'],
      whatIs: {
        title: 'Is your leg pain a circulation problem?',
        text: ['Not all leg pain is a muscle or joint issue. Veins and arteries that do not carry blood well can cause pain, swelling and heaviness.', 'Our Santa Ana cardiologists examine your legs and use imaging to see how blood flows.'],
        sub: { title: 'Veins, arteries and clots', text: ['Varicose veins form when vein valves weaken. Peripheral artery disease narrows leg arteries, and pain when walking is a key sign.', 'A deep vein clot can cause sudden pain and may travel to the lungs, so sudden leg pain needs quick attention.'] },
      },
      candidates: { title: 'When leg pain is worth a visit', text: 'If pain returns, comes on when you walk, or comes with visible vein changes, our Santa Ana team can help.' },
      localText: 'This is the office for this page. Our Newport Beach offices are also open to you if one is closer.',
      pathText: 'Your Santa Ana visit starts with your history and an exam, then imaging. Here is the usual path.',
      faqs: [
        { q: 'What imaging do you use?', a: 'Ultrasound and, when more detail is needed, an angiogram. They show blood flow and any blockages.' },
        { q: 'Do you treat varicose veins?', a: 'Yes. We offer radiofrequency ablation, MOCA and ultrasound-guided foam sclerotherapy.' },
        { q: 'When is leg pain an emergency?', a: 'Call 911 if sudden leg pain comes with chest pain or trouble breathing, since a clot may have reached the lungs.' },
      ],
    }),
    mk(LEG, 'newport-von-karman', {
      meta: 'Leg pain and circulation care at our Von Karman Ave. office in Newport Beach, CA 92660. Vein and artery treatment.',
      lede: 'Our Von Karman office in Newport Beach looks at the circulation behind your leg pain, and treats veins and arteries without major surgery where possible.',
      alts: ['A doctor performing a vein ultrasound on a patient’s leg', 'A leg ultrasound scan being done with a probe', 'A woman holding her calves in pain'],
      whatIs: {
        title: 'Find out what is behind your leg pain.',
        text: ['Aching, heavy or painful legs can come from the blood vessels. Finding out which vessels are involved shapes the treatment.', 'At our Von Karman office, we review your history, examine your legs and use imaging.'],
        sub: { title: 'What is claudication?', text: ['Claudication is leg pain that happens when you walk. It is a main sign of peripheral artery disease, where plaque narrows the arteries.', 'Veins can be the cause too. In varicose veins, blood pools because the valves no longer work well.'] },
      },
      candidates: { title: 'Signs it is time to call us', text: 'If any of these sound familiar, a circulation check can show what is going on.' },
      localText: 'This is the office for this page, in Suite 260. Our Santa Ana and Superior Ave. offices are also open to you.',
      pathText: 'At the Von Karman office we talk, we scan, and we plan. Here is the usual path.',
      faqs: [
        { q: 'What does an interventional cardiologist do for leg pain?', a: 'They use catheter-based, minimally invasive methods, such as angioplasty to widen an artery or atherectomy to remove plaque.' },
        { q: 'What is a stent?', a: 'A small device that can be placed after angioplasty to keep a widened artery open.' },
        { q: 'Can a long trip cause a clot?', a: 'Yes. A deep vein clot can follow long travel, surgery or long periods of inactivity. If you have sudden leg pain after one of these, get checked.' },
      ],
    }),
    mk(LEG, 'newport-superior', {
      meta: 'Leg pain and circulation care at our Superior Ave. office in Newport Beach, CA 92663: veins, arteries and clots.',
      lede: 'Our Superior Ave. office in Newport Beach checks your veins and arteries to find the cause of your leg pain, close to where you live.',
      alts: ['A doctor performing a vascular ultrasound on a patient’s leg', 'A patient in a gown having a circulation test in a medical suite', 'A woman holding her knee and calf in pain'],
      whatIs: {
        title: 'Leg pain, checked close to home.',
        text: ['When your legs hurt, you want to know whether the cause is the circulation. A quick visit and a scan can tell you.', 'At our Superior Ave. office, we look at both veins and arteries, since either can cause pain.'],
        sub: { title: 'Treatments that avoid big surgery', text: ['Vein problems can be closed off with ablation, so blood uses healthier veins. Artery narrowing can be opened with a balloon and a stent.', 'Your cardiologist will explain which fits your results.'] },
      },
      candidates: { title: 'When to make an appointment', text: 'Pain that returns, grows or shows up when you walk deserves a look.' },
      localText: 'This is the office for this page, in Suite 255. Our Von Karman and Santa Ana offices are also open to you.',
      pathText: 'Care at the Superior Ave. office moves from an exam, to a scan, to a plan. Here is the usual path.',
      faqs: [
        { q: 'Is leg pain a sign of heart disease?', a: 'It can be linked. Peripheral artery disease comes from plaque buildup, the same process that can affect the heart’s arteries.' },
        { q: 'What is foam sclerotherapy?', a: 'It is an ultrasound-guided treatment for problem veins.' },
        { q: 'What should I bring?', a: 'Bring a list of your medicines and notes on when your pain starts. Your personal and family history helps us too.' },
      ],
    }),
  ],

  // ───────────── Fainting (syncope)
  'syncope': [
    mk(SYN, 'santa-ana', {
      meta: 'Fainting (syncope) evaluation at our Santa Ana office: ECG, echocardiogram and monitoring with on-site diagnostics.',
      lede: 'If you have fainted, or nearly fainted, our Santa Ana office finds out why. Most causes are harmless, and we make sure the heart is not one of them.',
      alts: ['Staff helping patients in a busy clinic waiting room', 'A doctor checking a patient’s pulse at the wrist', 'A clinician helping an older woman walk in a clinic hall'], pos: '50% 45%',
      whatIs: {
        title: 'Fainted? Let us check your heart.',
        text: ['Syncope is a short loss of consciousness, often after feeling dizzy, nauseous or sweaty. It is frightening, even when the cause is simple.', 'Our Santa Ana cardiologists review what happened, check your blood pressure and heart rate, and run an ECG.'],
        sub: { title: 'Harmless causes', text: ['Standing up too fast, heat, dehydration, heavy sweating and tiredness can all cause a faint. So can pain or strong emotion.', 'These are usually harmless, but if they repeat, it is worth being sure.'] },
      },
      candidates: { title: 'When to book a fainting visit', text: 'A single faint after standing up fast may be nothing. Our Santa Ana team can help with the situations below.' },
      localText: 'This is the office for this page. Our Newport Beach offices are also open to you if one is closer.',
      pathText: 'Your Santa Ana visit starts simple and adds tests only as needed. Here is the usual path.',
      faqs: [
        { q: 'Can I have testing at the Santa Ana office?', a: 'Yes. Our on-site diagnostic facilities cover many tests, such as an ECG and an echocardiogram.' },
        { q: 'Should someone come with me?', a: 'It can help. A person who saw you faint can describe what happened, which is useful for the doctor.' },
        { q: 'What should I do if I faint?', a: 'Call 911 if you faint with chest pain, a racing heartbeat or trouble breathing, or if you are hurt. Otherwise, book a visit soon.' },
      ],
    }),
    mk(SYN, 'newport-von-karman', {
      meta: 'Fainting (syncope) evaluation at our Von Karman Ave. office in Newport Beach, CA 92660, with on-site heart tests.',
      lede: 'Our Von Karman office in Newport Beach helps you understand why you fainted, and checks whether the heart is the cause.',
      alts: ['A nurse and colleagues helping a man who has fainted at his desk', 'Staff helping an older person who feels faint in a pharmacy', 'A man being supported by staff after feeling dizzy'],
      whatIs: {
        title: 'Understand why you fainted.',
        text: ['Fainting can happen at work, at the store or at home. Even when you feel fine afterward, it is worth asking why.', 'At our Von Karman office, we start with a conversation and basic checks, then use tests only if they are needed.'],
        sub: { title: 'Fainting and the heart', text: ['A heartbeat that is too fast or too slow, low blood pressure, blocked blood flow, heart failure and atrial fibrillation can all cause fainting.', 'That is why we pay close attention to fainting during exercise, or with palpitations.'] },
      },
      candidates: { title: 'Signs it is time to call us', text: 'If any of these sound like what happened to you, set up a visit.' },
      localText: 'This is the office for this page, in Suite 260. Our Santa Ana and Superior Ave. offices are also open to you.',
      pathText: 'At the Von Karman office we ask, we check, and then we test if needed. Here is the usual path.',
      faqs: [
        { q: 'What is neurally mediated syncope?', a: 'It is fainting that is usually harmless and often triggered by pain or emotional distress. A tilt-table test can help find it.' },
        { q: 'What does a Holter or event monitor do?', a: 'It records your heart rhythm over time, so we can see what happens when you feel symptoms.' },
        { q: 'Can medicines cause fainting?', a: 'Sometimes. Changing a medicine is one possible treatment, so please bring a list of all you take.' },
      ],
    }),
    mk(SYN, 'newport-superior', {
      meta: 'Fainting (syncope) evaluation at our Superior Ave. office in Newport Beach, CA 92663. Heart tests and a clear plan.',
      lede: 'Our Superior Ave. office in Newport Beach looks into fainting spells, with a clear plan when the cause is found.',
      alts: ['A doctor helping an older woman in a waiting area', 'Staff helping a patient in a wheelchair in a clinic lobby', 'A doctor and a nurse helping an older patient in a wheelchair'], pos: '50% 45%',
      whatIs: {
        title: 'Fainting spells, explained.',
        text: ['A faint can be a one-time event or a sign that something needs care. A careful check tells the difference.', 'At our Superior Ave. office, we look at your history, your blood pressure and your heart.'],
        sub: { title: 'How it is treated', text: ['The plan depends on the cause. It may mean more salt and fluids, a change to a medicine, preventive medicine, or a procedure for a rhythm problem.', 'Many people need no more than a simple change.'] },
      },
      candidates: { title: 'When to make an appointment', text: 'Fainting that repeats, or comes with a racing heart or exercise, is worth a visit.' },
      localText: 'This is the office for this page, in Suite 255. Our Von Karman and Santa Ana offices are also open to you.',
      pathText: 'Care at the Superior Ave. office moves from a talk, to checks, to a plan. Here is the usual path.',
      faqs: [
        { q: 'Is fainting more risky for older adults?', a: 'Yes. Fainting can lead to injury and hospital stays, and it is more dangerous for older adults, so it should be checked.' },
        { q: 'What tests might I need?', a: 'An ECG comes first. We may add an echocardiogram, an exercise stress test, Holter or event monitoring, or a tilt-table test.' },
        { q: 'When should I call 911?', a: 'If you faint with chest pain, a racing or irregular heartbeat or trouble breathing, or if you are hurt and do not wake up quickly.' },
      ],
    }),
  ],
};
