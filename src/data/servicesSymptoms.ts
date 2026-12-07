// Symptom service pages (general version). Text is written in our own words from the live website's pages
// and general cardiology knowledge: have the physicians review it before launch.
// Photos for the general page reuse the office-page photos (see serviceVariants.ts for the Shutterstock IDs).
import type { ServiceContent } from './services';

const nearby = ['Santa Ana', 'Newport Beach', 'Irvine', 'Costa Mesa', 'Tustin', 'Orange', 'Fountain Valley', 'Huntington Beach'];
const img = (svc: string, off: string, k: string) => `/images/services/${svc}/${off}/${k}.jpg`;
const local = (topic: string) => ({
  eyebrow: 'Local Care',
  title: `${topic} care in Santa Ana & Newport Beach`,
  text: 'Choose the office closest to you. Each one can see you for this, and many tests are done in our own practice.',
});
const rel = (...xs: [string, string][]) => xs.map(([label, slug]) => ({ label, href: `/services/${slug}` }));

export const symptomServices: ServiceContent[] = [
  // ───────────── Shortness of breath
  {
    slug: 'shortness-of-breath', title: 'Shortness of Breath', topic: 'shortness of breath', category: 'Symptoms',
    metaTitle: 'Shortness of Breath Evaluation in Santa Ana & Newport Beach, CA | Cardiology Specialists of Orange County',
    metaDescription: 'Board certified cardiologists find out if a heart condition is behind your shortness of breath. On-site testing in Santa Ana and Newport Beach. Call or book online.',
    eyebrow: 'Symptom Care',
    lede: 'Feeling out of breath can have many causes. Our cardiologists check whether your heart is part of the reason, and explain what they find.',
    photos: {
      hero: { src: img('shortness-of-breath', 'santa-ana', 'hero'), alt: 'A doctor talking with a patient at a desk in a bright clinic', position: '50% 40%' },
      overview: { src: img('shortness-of-breath', 'newport-von-karman', 'overview'), alt: 'A doctor checking a patient’s heartbeat with a stethoscope' },
      candidates: { src: img('shortness-of-breath', 'newport-superior', 'candidates'), alt: 'A doctor with a stethoscope speaking with a patient' },
    },
    whatIs: {
      title: 'Why do you feel out of breath?',
      text: [
        'Shortness of breath, also called dyspnea, is the feeling that you cannot get enough air. It can feel like tightness in the chest, air hunger or simply being breathless.',
        'Often the cause is not serious. Hard exercise, or hot and humid weather, can do it. But it can also point to a problem with the heart or the lungs, so it is worth finding out.',
      ],
      sub: {
        title: 'Could it be your heart?',
        text: [
          'Heart conditions such as heart rhythm problems, heart failure, cardiomyopathy and pericarditis can all cause breathlessness. Lung conditions, anemia, anxiety and allergic reactions can too.',
          'Breathlessness can start suddenly and pass quickly, or it can be long lasting and get worse with activity. A cardiologist helps tell these causes apart.',
        ],
      },
    },
    candidates: {
      title: 'When to have shortness of breath checked',
      text: 'If you are often out of breath, or it is getting worse, it is time to book a visit. You do not need to know the cause first.',
      conditionsTitle: 'Possible causes',
      conditions: ['Heart rhythm problems (arrhythmia)', 'Congestive heart failure', 'Cardiomyopathy or pericarditis', 'Lung conditions such as asthma, COPD or pneumonia', 'Anemia', 'Anxiety or an allergic reaction'],
      symptomsTitle: 'Signs to watch',
      symptoms: ['A feeling of not getting enough air', 'Chest tightness', 'Swelling in the legs or ankles', 'Trouble breathing when lying down', 'Breathlessness that gets worse with activity', 'Breathlessness that starts suddenly'],
    },
    local: local('Shortness of breath'),
    treatments: {
      title: 'How shortness of breath is looked at and treated',
      text: 'Treatment depends on the cause. First we find out whether your heart is involved. Then your cardiologist builds a plan around what we find.',
      cards: [
        { title: 'Your visit', items: ['Your symptoms', 'Your health history', 'Your family history', 'A physical exam'] },
        { title: 'Tests', items: ['Lab work', 'Electrocardiogram (EKG)', 'Echocardiogram', 'Stress test', 'Cardiac catheterization, if needed'] },
        { title: 'If it is your heart', note: 'When a heart condition is behind the breathlessness, your cardiologist explains it and plans treatment for that condition.' },
        { title: 'If it is not your heart', note: 'Tests can also rule out the heart. We tell you what we found, so you know your next step.' },
      ],
    },
    path: {
      title: 'How we find the cause',
      text: 'Most heart tests are done on site, so we can start looking for answers in our own offices. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We talk about your symptoms, your history and your family history, and examine you.', icon: 'visit' },
        { label: 'Step 2', title: 'Electrocardiogram (EKG)', text: 'It records the electrical activity of your heart.', icon: 'ecg' },
        { label: 'Step 3', title: 'Echocardiogram', text: 'An ultrasound that shows how your heart looks and moves.', icon: 'echo' },
        { label: 'If needed', title: 'More testing', text: 'If the cause is still unclear, we may add a stress test or cardiac catheterization.', icon: 'tests' },
        { label: 'Step 4', title: 'Your plan', text: 'We explain what we found and what comes next.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call 911',
      text: 'Shortness of breath can be an emergency. Do not wait for an appointment if you have any of these.',
      points: ['Severe breathlessness that limits what you can do', 'Breathlessness with chest pain', 'Feeling faint', 'A change in how clearly you think', 'Do not drive yourself. Call 911.'],
    },
    faqs: [
      { q: 'Is shortness of breath always a heart problem?', a: 'No. Exercise, hot weather, lung conditions, anemia and anxiety can all cause it. Because it can also come from the heart, it is worth having checked if it keeps happening.' },
      { q: 'What happens at a shortness of breath visit?', a: 'The doctor asks about your symptoms, your own health history and your family history, then does a physical exam and lab work. Tests such as an EKG, an echocardiogram or a stress test may follow.' },
      { q: 'Are tests done in your offices?', a: 'Yes. We do most cardiovascular tests on site, so many can be done in our own practice.' },
      { q: 'When should I get help right away?', a: 'Call 911 or go to the nearest emergency room if you are severely short of breath, or if breathlessness comes with chest pain, feeling faint or a change in how clearly you think.' },
    ],
    related: rel(['Chest Pain', 'chest-pain'], ['Heart Palpitations', 'heart-palpitations'], ['High Blood Pressure', 'high-blood-pressure'], ['Echocardiogram', 'echocardiogram'], ['Stress Testing', 'stress-testing'], ['Congestive Heart Failure', 'congestive-heart-failure']),
    offeredAt: 'all', nearby,
  },

  // ───────────── High blood pressure
  {
    slug: 'high-blood-pressure', title: 'High Blood Pressure', topic: 'high blood pressure', category: 'Symptoms',
    metaTitle: 'High Blood Pressure Care in Santa Ana & Newport Beach, CA | Cardiology Specialists of Orange County',
    metaDescription: 'Board certified cardiologists treat and monitor high blood pressure with medicine, lifestyle plans and on-site testing. Santa Ana and Newport Beach offices.',
    eyebrow: 'Symptom Care',
    lede: 'High blood pressure often has no signs, yet it strains your heart and arteries. Our cardiologists help you control it before it causes harm.',
    photos: {
      hero: { src: img('high-blood-pressure', 'santa-ana', 'hero'), alt: 'A smiling doctor checking an older woman’s blood pressure', position: '50% 35%' },
      overview: { src: img('high-blood-pressure', 'newport-von-karman', 'overview'), alt: 'A smiling nurse taking an older woman’s blood pressure' },
      candidates: { src: img('high-blood-pressure', 'newport-superior', 'candidates'), alt: 'A nurse measuring an older patient’s blood pressure' },
    },
    whatIs: {
      title: 'Why high blood pressure needs attention',
      text: [
        'About one in three American adults is at risk of heart disease and stroke because of high blood pressure. It is often called the silent killer, because many people feel fine until damage has been done.',
        'If you have headaches, feel tired often, or have family members with high blood pressure, a simple check can tell you where you stand.',
      ],
      sub: {
        title: 'What does it do to your body?',
        text: [
          'High blood pressure means the blood pushes too hard against the walls of your vessels, all the time. Over the years this can build up plaque and narrow the arteries, which raises pressure even more.',
          'It raises the chance of stroke, aneurysm, heart rhythm problems, heart attack, kidney disease and heart failure. The good news is that it can be treated.',
        ],
      },
    },
    candidates: {
      title: 'Who should have blood pressure checked',
      text: 'Anyone can have high blood pressure, but some things make it more likely. If any of these sound like you, book a visit.',
      conditionsTitle: 'Common risk factors',
      conditions: ['A family history of high blood pressure', 'Smoking', 'Being overweight', 'Sleep apnea', 'Being over 65', 'Stress or little exercise', 'A diet high in salt, or low in potassium and vitamin D'],
      symptomsTitle: 'What you may notice',
      symptoms: ['Often, nothing at all', 'Headaches', 'Feeling tired', 'A family history that worries you'],
    },
    local: local('High blood pressure'),
    treatments: {
      title: 'How high blood pressure is treated',
      text: 'Most plans combine medicine with changes to daily life. Your cardiologist adjusts the plan as your numbers change.',
      cards: [
        { title: 'Medicine', note: 'Medicine is the base of most plans. Your cardiologist chooses what fits you and checks that it is working.' },
        { title: 'Lifestyle', items: ['Stress management', 'Weight management', 'A high-fiber, low-fat diet with fruits and vegetables', 'Regular exercise'] },
        { title: 'Monitoring', items: ['Ambulatory blood pressure monitor', 'Echocardiogram', 'Electrocardiogram (ECG)'] },
        { title: 'Looking for a cause', note: 'Sometimes another condition or a medicine is raising your pressure, such as a thyroid or kidney problem. When that is the case, treating it helps.' },
      ],
    },
    path: {
      title: 'How we get your pressure under control',
      text: 'We look at the numbers, at your heart, and at your daily life. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We check your blood pressure and talk about your health and family history.', icon: 'visit' },
        { label: 'Step 2', title: 'Electrocardiogram (ECG)', text: 'It shows whether high pressure has affected the electrical activity of your heart.', icon: 'ecg' },
        { label: 'Step 3', title: 'Echocardiogram', text: 'An ultrasound that shows how your heart is working under pressure.', icon: 'echo' },
        { label: 'If needed', title: 'Ambulatory monitoring', text: 'A small monitor tracks your pressure through a normal day.', icon: 'tests' },
        { label: 'Step 4', title: 'Your plan', text: 'We set up medicine and lifestyle steps, and follow your progress.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call 911',
      text: 'Very high blood pressure can be an emergency. Do not wait for an appointment if you have any of these.',
      points: ['Chest pain', 'Trouble breathing', 'Sudden weakness or numbness, or trouble speaking', 'Do not drive yourself. Call 911.'],
    },
    faqs: [
      { q: 'Why is high blood pressure called the silent killer?', a: 'Because it often causes no signs. Many people do not know they have it until it has harmed the heart, the arteries or other organs.' },
      { q: 'Can high blood pressure be treated?', a: 'Yes. Most people do well with medicine plus lifestyle changes, such as managing stress, keeping a healthy weight, eating more fruits and vegetables, and exercising.' },
      { q: 'Do you monitor my blood pressure over time?', a: 'Yes. We follow patients with tests such as ambulatory monitors, echocardiograms and electrocardiograms.' },
      { q: 'What causes high blood pressure?', a: 'Sometimes there is no clear cause. Other times it is linked to another condition or a substance, such as a thyroid or kidney disorder, certain medicines, or drug or alcohol use. Smoking, age, weight, stress and diet also play a part.' },
    ],
    related: rel(['Chest Pain', 'chest-pain'], ['Shortness of Breath', 'shortness-of-breath'], ['Heart Palpitations', 'heart-palpitations'], ['Echocardiogram', 'echocardiogram'], ['Arrhythmia Monitoring', 'arrhythmia-monitoring'], ['Congestive Heart Failure', 'congestive-heart-failure']),
    offeredAt: 'all', nearby,
  },

  // ───────────── Heart palpitations
  {
    slug: 'heart-palpitations', title: 'Heart Palpitations', topic: 'heart palpitations', category: 'Symptoms',
    metaTitle: 'Heart Palpitations Evaluation in Santa Ana & Newport Beach, CA | Cardiology Specialists of Orange County',
    metaDescription: 'Racing or pounding heartbeat? Board certified cardiologists find the cause with on-site EKG, echocardiogram and rhythm monitoring in Santa Ana and Newport Beach.',
    eyebrow: 'Symptom Care',
    lede: 'A racing or pounding heartbeat is usually not serious, but it can point to a heart problem. Our cardiologists find out which it is.',
    photos: {
      hero: { src: img('heart-palpitations', 'santa-ana', 'hero'), alt: 'A technician attaching heart monitor leads to a patient', position: '50% 40%' },
      overview: { src: img('heart-palpitations', 'newport-von-karman', 'overview'), alt: 'A doctor checking a patient’s pulse at the wrist' },
      candidates: { src: img('heart-palpitations', 'newport-superior', 'candidates'), alt: 'A person wearing a portable heart monitor and blood pressure cuff' },
    },
    whatIs: {
      title: 'What are heart palpitations?',
      text: [
        'Palpitations are the feeling that your heart is beating faster than normal. Many people describe racing or pounding, felt in the chest, the throat or the neck.',
        'They are usually not serious. Still, they can sometimes be a sign of a heart condition, so frequent or worsening episodes deserve a check.',
      ],
      sub: {
        title: 'What can set them off?',
        text: [
          'Everyday triggers include caffeine, nicotine, stress, anxiety, exercise and side effects of some medicines. Hormone changes, such as menopause or pregnancy, can also cause them.',
          'Other causes are an overactive thyroid, changes in blood potassium, low oxygen in the blood, and heart disease or heart valve problems.',
        ],
      },
    },
    candidates: {
      title: 'When to have palpitations checked',
      text: 'An occasional flutter that passes quickly may not need treatment. If it happens often or gets worse, book a visit.',
      conditionsTitle: 'Common causes',
      conditions: ['Caffeine, nicotine, stress or anxiety', 'Side effects of medicines', 'Hormone changes, such as menopause or pregnancy', 'An overactive thyroid', 'Heart disease or valve problems', 'Low oxygen or changes in blood potassium'],
      symptomsTitle: 'How it can feel',
      symptoms: ['A racing heartbeat', 'A pounding heartbeat', 'Pounding felt in the chest, throat or neck', 'Episodes that come back or get worse'],
    },
    local: local('Heart palpitations'),
    treatments: {
      title: 'How palpitations are looked at and treated',
      text: 'Treatment depends on the cause. Some episodes need no treatment at all. Others need a plan, and we build it with you.',
      cards: [
        { title: 'Your review', items: ['Your symptoms', 'Personal and family history', 'Your medicines and supplements', 'A physical exam'] },
        { title: 'Heart tests', items: ['Electrocardiogram (EKG)', 'Stress testing', 'Echocardiogram', 'Cardiac catheterization, if needed'] },
        { title: 'Rhythm monitoring', items: ['Holter monitoring', 'Event recording'] },
        { title: 'Your plan', note: 'If the cause is a trigger such as caffeine, we talk about changes. If a heart condition is found, we plan treatment for it.' },
      ],
    },
    path: {
      title: 'How we find the cause',
      text: 'Most cardiac testing is done on site. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We review your symptoms, history, medicines and supplements.', icon: 'visit' },
        { label: 'Step 2', title: 'Electrocardiogram (EKG)', text: 'It records the electrical activity of your heart.', icon: 'ecg' },
        { label: 'Step 3', title: 'Rhythm monitoring', text: 'A Holter or event recorder catches episodes that come and go.', icon: 'tests' },
        { label: 'If needed', title: 'More testing', text: 'We may add an echocardiogram, a stress test or cardiac catheterization.', icon: 'echo' },
        { label: 'Step 4', title: 'Your plan', text: 'We explain what we found and the care that fits.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call 911',
      text: 'Palpitations with other symptoms can be a warning sign. Do not wait for an appointment if you have any of these.',
      points: ['Palpitations with shortness of breath', 'Palpitations with chest pain', 'Palpitations with fainting or dizziness', 'Palpitations with unusual sweating', 'Do not drive yourself. Call 911.'],
    },
    faqs: [
      { q: 'Are heart palpitations dangerous?', a: 'Usually not. But they can signal a heart condition, so frequent or worsening episodes should be checked.' },
      { q: 'What tests find the cause of palpitations?', a: 'An EKG is common. Depending on your case, we may add stress testing, an echocardiogram, Holter monitoring or event recording.' },
      { q: 'What is a Holter monitor?', a: 'It is a small device you wear that records your heart rhythm over time, so we can catch episodes that do not happen during your visit.' },
      { q: 'Do I need treatment for occasional palpitations?', a: 'Occasional episodes that pass quickly may not need treatment. Your cardiologist will tell you what makes sense for you.' },
    ],
    related: rel(['Chest Pain', 'chest-pain'], ['Shortness of Breath', 'shortness-of-breath'], ['Syncope', 'syncope'], ['Arrhythmia Monitoring', 'arrhythmia-monitoring'], ['Echocardiogram', 'echocardiogram'], ['Atrial Fibrillation', 'atrial-fibrillation']),
    offeredAt: 'all', nearby,
  },

  // ───────────── Leg pain
  {
    slug: 'leg-pain', title: 'Leg Pain', topic: 'leg pain', category: 'Symptoms',
    metaTitle: 'Leg Pain & Circulation Care in Santa Ana & Newport Beach, CA | Cardiology Specialists of Orange County',
    metaDescription: 'Leg pain from poor circulation? Cardiologists treat peripheral artery disease, varicose veins and DVT with minimally invasive care in Santa Ana and Newport Beach.',
    eyebrow: 'Symptom Care',
    lede: 'Many causes of leg pain start in your circulation. Our cardiologists find the cause and treat it, often with minimally invasive procedures.',
    photos: {
      hero: { src: img('leg-pain', 'santa-ana', 'hero'), alt: 'A doctor performing a leg ultrasound in a clinic', position: '50% 40%' },
      overview: { src: img('leg-pain', 'newport-von-karman', 'overview'), alt: 'A leg ultrasound scan being done with a probe' },
      candidates: { src: img('leg-pain', 'newport-superior', 'candidates'), alt: 'A woman holding her knee and calf in pain' },
    },
    whatIs: {
      title: 'What might be causing your leg pain?',
      text: [
        'Leg pain is not always a muscle or joint problem. Often it comes from the blood vessels, when blood cannot flow through the legs the way it should.',
        'Our board certified cardiologists and interventional cardiologists look at the circulation in your legs and treat the cause.',
      ],
      sub: {
        title: 'Three common circulation causes',
        text: [
          'Varicose veins happen when the one-way valves in your veins weaken. Blood pools, and the veins swell and twist. Peripheral artery disease (PAD) happens when plaque narrows the arteries in the legs and feet, and a key sign is pain when walking, called claudication.',
          'Deep vein thrombosis (DVT) is a blood clot in a deep vein. It can cause sudden leg pain, often after a long trip, surgery or time spent inactive. A clot can travel to the lungs, which is the more urgent concern.',
        ],
      },
    },
    candidates: {
      title: 'When to have leg pain checked',
      text: 'If leg pain comes back, shows up when you walk, or comes with visible vein changes, a circulation check can help.',
      conditionsTitle: 'What we look for',
      conditions: ['Varicose veins', 'Peripheral artery disease (PAD)', 'Deep vein thrombosis (DVT)'],
      symptomsTitle: 'Common signs',
      symptoms: ['Leg pain when you walk', 'Swollen, twisted veins you can see', 'Sudden leg pain after a long trip, surgery or time in bed', 'Pain in the legs or feet that returns'],
    },
    local: local('Leg pain'),
    treatments: {
      title: 'Treatment options for leg pain',
      text: 'We use minimally invasive catheter-based care where we can. Your cardiologist picks what fits your results.',
      cards: [
        { title: 'Venous ablation', blurbs: [
          { title: 'Radiofrequency ablation', text: 'Closes a problem vein so blood reroutes through healthier ones.' },
          { title: 'MOCA', text: 'Mechanochemical endovenous ablation also closes a problem vein.' },
        ] },
        { title: 'Foam sclerotherapy', note: 'An ultrasound-guided treatment for problem veins.' },
        { title: 'Angioplasty', note: 'A catheter-guided balloon widens a narrowed artery. Sometimes a stent is placed to keep it open.' },
        { title: 'Atherectomy', note: 'Removes plaque from a narrowed artery with a scraping tool.' },
      ],
    },
    path: {
      title: 'How we find the cause',
      text: 'We look at your history, your legs and how blood is flowing. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We review your personal and family history and examine your legs.', icon: 'visit' },
        { label: 'Step 2', title: 'Ultrasound', text: 'It shows blood flow in your legs and any blockage.', icon: 'echo' },
        { label: 'If needed', title: 'Angiogram', text: 'A closer look at the arteries when more detail is needed.', icon: 'tests' },
        { label: 'Step 3', title: 'Your plan', text: 'We explain what we found and the treatment that fits.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call 911',
      text: 'A blood clot can travel to the lungs. Do not wait for an appointment if you have any of these.',
      points: ['Sudden leg pain with chest pain', 'Sudden leg pain with trouble breathing', 'Coughing up blood', 'Do not drive yourself. Call 911.'],
    },
    faqs: [
      { q: 'Can leg pain come from my heart or circulation?', a: 'Yes. Poor circulation is a common cause, including peripheral artery disease, varicose veins and deep vein thrombosis.' },
      { q: 'How is leg pain diagnosed?', a: 'We review your personal and family history and examine your legs. Imaging such as an ultrasound or angiogram shows blood flow and any blockage.' },
      { q: 'What is claudication?', a: 'It is leg pain that shows up when you walk. It is a main sign of peripheral artery disease.' },
      { q: 'What treatments do you offer?', a: 'Vein treatments such as radiofrequency ablation, MOCA and foam sclerotherapy, and artery treatments such as angioplasty and atherectomy.' },
    ],
    related: rel(['Peripheral Artery Intervention', 'peripheral-artery-intervention'], ['Venous Ablations', 'venous-ablations'], ['Varicose Veins', 'varicose-veins'], ['Arterial / Venous Ultrasound', 'arterial-venous-ultrasound'], ['Chest Pain', 'chest-pain'], ['Shortness of Breath', 'shortness-of-breath']),
    offeredAt: 'all', nearby,
  },

  // ───────────── Syncope
  {
    slug: 'syncope', title: 'Fainting (Syncope)', topic: 'fainting', category: 'Symptoms',
    metaTitle: 'Fainting (Syncope) Evaluation in Santa Ana & Newport Beach, CA | Cardiology Specialists of Orange County',
    metaDescription: 'Fainting is usually harmless but can signal a heart problem. Cardiologists test and treat the cause with on-site diagnostics in Santa Ana and Newport Beach.',
    eyebrow: 'Symptom Care',
    lede: 'Fainting is usually not a serious problem, but sometimes it comes from the heart. Our cardiologists find out which, with testing on site.',
    photos: {
      hero: { src: img('syncope', 'santa-ana', 'hero'), alt: 'Staff helping patients in a busy clinic waiting room', position: '50% 45%' },
      overview: { src: img('syncope', 'newport-von-karman', 'overview'), alt: 'Staff helping an older person who feels faint in a pharmacy' },
      candidates: { src: img('syncope', 'newport-superior', 'candidates'), alt: 'A doctor and a nurse helping an older patient in a wheelchair' },
    },
    whatIs: {
      title: 'What is fainting, and why does it happen?',
      text: [
        'Syncope is a short loss of consciousness. Before it happens, many people feel nauseous, dizzy, lightheaded or have sweaty palms.',
        'Often the cause is harmless: blood pooling in the legs after standing up fast, heat, dehydration, heavy sweating or tiredness. Fainting from pain or strong emotion, called neurally mediated syncope, is usually harmless too.',
      ],
      sub: {
        title: 'When fainting comes from the heart',
        text: [
          'Fainting can be a sign of a heart condition, such as a heart rhythm that is too fast or too slow, low blood pressure, a blocked flow of blood, severe aortic stenosis, heart failure or atrial fibrillation.',
          'Fainting can lead to injury or a hospital stay, and it is more dangerous for older adults. That is why repeated or unexplained fainting should be checked.',
        ],
      },
    },
    candidates: {
      title: 'When to have fainting checked',
      text: 'One faint after standing up fast may be nothing. These situations are worth a visit.',
      conditionsTitle: 'Reasons to be seen',
      conditions: ['Fainting during exercise', 'Palpitations or an irregular heartbeat before fainting', 'A family history of repeated fainting', 'Fainting that happens again and again'],
      symptomsTitle: 'Warning signs before a faint',
      symptoms: ['Nausea', 'Dizziness', 'Lightheadedness', 'Sweaty palms'],
    },
    local: local('Fainting'),
    treatments: {
      title: 'How fainting is treated',
      text: 'Treatment depends on the cause. Your cardiologist picks the simplest step that works for you.',
      cards: [
        { title: 'Everyday steps', note: 'Some people do well with more salt and fluids, if their doctor advises it.' },
        { title: 'Medicines', items: ['Changing a medicine that may be causing it', 'Preventive medicine'] },
        { title: 'Procedures', note: 'When a heart rhythm problem is the cause, a minimally invasive procedure such as catheter ablation may be used.' },
        { title: 'Related care', note: 'Arrhythmia monitoring and pacemaker care are also part of our practice, if your results point that way.' },
      ],
    },
    path: {
      title: 'How we find the cause',
      text: 'We start simple and add tests only as needed. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We check your blood pressure and heart rate and talk about what happened.', icon: 'visit' },
        { label: 'Step 2', title: 'Electrocardiogram (ECG)', text: 'It records the electrical activity of your heart.', icon: 'ecg' },
        { label: 'Step 3', title: 'Echocardiogram', text: 'An ultrasound that shows how your heart looks and moves.', icon: 'echo' },
        { label: 'If needed', title: 'More testing', text: 'An exercise stress test, Holter or event monitoring, or a tilt-table test.', icon: 'tests' },
        { label: 'Step 4', title: 'Your plan', text: 'We explain what we found and the treatment that fits.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call 911',
      text: 'Fainting can be an emergency. Do not wait for an appointment if you have any of these.',
      points: ['Fainting with chest pain', 'Fainting with a racing or irregular heartbeat', 'Fainting with trouble breathing', 'A fall with injury, or someone who does not wake up quickly', 'Do not drive yourself. Call 911.'],
    },
    faqs: [
      { q: 'Is fainting serious?', a: 'Usually not. But it can sometimes signal a heart problem, so fainting that is repeated, unexplained or linked to exercise should be checked.' },
      { q: 'What tests are used for fainting?', a: 'A check-up, blood pressure and heart rate, and an ECG come first. We may add an echocardiogram, an exercise stress test, Holter or event monitoring, or a tilt-table test.' },
      { q: 'What is a tilt-table test?', a: 'It helps find out whether neurally mediated syncope is the cause of your fainting.' },
      { q: 'Do you do testing on site?', a: 'Yes. We have on-site diagnostic facilities, so many tests can be done in our own practice.' },
    ],
    related: rel(['Heart Palpitations', 'heart-palpitations'], ['Shortness of Breath', 'shortness-of-breath'], ['Echocardiogram', 'echocardiogram'], ['Stress Testing', 'stress-testing'], ['Arrhythmia Monitoring', 'arrhythmia-monitoring'], ['Pacemakers', 'pacemakers']),
    offeredAt: 'all', nearby,
  },
];
