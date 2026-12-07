// Conditions: Atrial Fibrillation, Arrhythmia, Heart Attack, Coronary Artery Disease, Congestive Heart Failure, Varicose Veins, Heart Murmur.
// Photos: all grey placeholders for now (Shutterstock download limit reached). Swap the files in public/images/services/<slug>/<office>/, keep the names.
// Medical text is paraphrased from the live site and general cardiology knowledge: physicians should review it.
import type { Def } from './servicesMore';

const PH = (s: string): [string, string, string] => [`Placeholder photo: ${s}`, `Placeholder photo: ${s}`, `Placeholder photo: ${s}`];
const E911 = 'Call 911. Do not drive yourself.';

export const conditionDefs: Def[] = [
  // ───────────── Atrial fibrillation
  {
    slug: 'atrial-fibrillation', title: 'Atrial Fibrillation', topic: 'atrial fibrillation', category: 'Conditions', evalLabel: 'AFib evaluation',
    h1: 'Atrial Fibrillation Care', metaName: 'Atrial Fibrillation (AFib) Treatment',
    metaDesc: 'Board certified cardiologists diagnose and treat atrial fibrillation, lower stroke risk and control heart rate. Santa Ana and Newport Beach offices.',
    eyebrow: 'Heart Condition',
    lede: 'AFib is the most common irregular heartbeat. We find it, control it and lower the stroke risk that comes with it.',
    alts: ['Cardiologist talking with a patient about his heart rhythm', 'Doctor listening to a patient’s heart with a stethoscope', 'Cardiologist writing notes beside a blood pressure cuff'],
    whatIs: {
      title: 'What is atrial fibrillation?',
      text: [
        'Atrial fibrillation, or AFib, is the most common type of arrhythmia. The upper chambers of the heart quiver instead of beating properly, so blood does not move into the lower chambers as it should.',
        'The result is an irregular heartbeat. Without timely treatment, AFib can lead to heart failure or stroke.',
      ],
      sub: {
        title: 'What causes it?',
        text: [
          'Many conditions can lead to AFib: obesity, heart attacks, thyroid disease, high blood pressure, coronary artery disease, sleep apnea and heart defects present from birth.',
          'Caffeine, tobacco and certain medicines can play a part. Sometimes there is no clear cause.',
        ],
      },
    },
    candidates: {
      title: 'Signs of AFib',
      text: 'Some people only notice an irregular heartbeat. Others feel unwell. Either way, it is worth a check.',
      conditionsTitle: 'Things that raise the risk',
      conditions: ['High blood pressure', 'Coronary artery disease', 'Thyroid disease', 'Sleep apnea', 'Obesity', 'A past heart attack', 'Caffeine and tobacco'],
      symptomsTitle: 'What you may notice',
      symptoms: ['An irregular heartbeat or palpitations', 'Weakness or tiredness', 'Shortness of breath', 'Chest pain', 'Dizziness or confusion', 'Trouble exercising', 'Fainting'],
    },
    treatments: {
      title: 'How AFib is treated',
      text: 'Treatment has two goals: control the heartbeat and lower the risk of stroke.',
      cards: [
        { title: 'Slow the heart rate', note: 'Beta-blockers or calcium channel blockers help slow a fast heartbeat.' },
        { title: 'Lower stroke risk', note: 'Anticoagulants, which are blood-thinning medicines, reduce the chance of a clot causing a stroke.' },
        { title: 'Treat the cause', note: 'For example, an overactive thyroid. For some people, avoiding caffeine helps.' },
        { title: 'Procedures', note: 'Pulmonary vein isolation ablation, if extra signals come from the pulmonary veins. AV node ablation, and sometimes a pacemaker.' },
      ],
    },
    path: {
      title: 'How we diagnose AFib',
      text: 'Most of the tests are non-invasive. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We talk about your symptoms and your health, and listen to your heart.', icon: 'visit' },
        { label: 'Step 2', title: 'EKG', text: 'It records the electrical activity of your heart.', icon: 'ecg' },
        { label: 'Step 3', title: 'Echo and monitors', text: 'An echocardiogram, plus Holter or event monitoring, show the heart and catch rhythms that come and go.', icon: 'echo' },
        { label: 'Step 4', title: 'Your plan', text: 'We build a treatment plan, which may include blood tests and medicine.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call 911',
      text: 'AFib raises stroke risk. Know the signs, and do not wait.',
      points: ['Sudden weakness or numbness, especially on one side', 'Trouble speaking, or a drooping face', 'Chest pain or severe shortness of breath', 'Fainting', E911],
    },
    faqs: [
      { q: 'Is AFib dangerous?', a: 'It can be. Without timely treatment, AFib can lead to heart failure or stroke. The good news is that it can be treated.' },
      { q: 'How is AFib diagnosed?', a: 'With non-invasive tests such as an electrocardiogram, an echocardiogram, Holter and event monitoring, and blood tests.' },
      { q: 'Do I need blood thinners?', a: 'Many people with AFib do, to lower stroke risk. Your cardiologist decides based on your own risk.' },
      { q: 'Can AFib be cured?', a: 'Some procedures, such as pulmonary vein isolation ablation, can treat the source. Your cardiologist explains whether one fits you.' },
    ],
    related: [['Arrhythmia', 'arrhythmia'], ['Arrhythmia Monitoring', 'arrhythmia-monitoring'], ['Heart Palpitations', 'heart-palpitations'], ['Pacemakers', 'pacemakers'], ['High Blood Pressure', 'high-blood-pressure']],
    offices: {
      'santa-ana': {
        meta: 'Atrial fibrillation (AFib) care at our Santa Ana office on N. Tustin Avenue, with EKG, echo and heart monitors on site.',
        lede: 'Our Santa Ana office diagnoses AFib with on-site tests, then builds a plan that controls it and protects you from stroke.',
        title: 'AFib care, from test to plan, in Santa Ana.',
        text: ['An irregular heartbeat can feel scary. Our Santa Ana team starts with an EKG and an echocardiogram, often in the same office.', 'If the rhythm comes and goes, we add a Holter or event monitor to catch it.'],
        extra: { q: 'Can I get a heart monitor at the Santa Ana office?', a: 'Yes. Holter and event monitoring are offered at our offices, and your cardiologist will tell you which one suits your symptoms.' },
        alts: ['Cardiologist talking with a patient about his heart rhythm', 'Doctor reviewing an ECG strip with a patient lying with chest electrodes', 'Senior man holding his chest with both hands'],
      },
      'newport-von-karman': {
        meta: 'Atrial fibrillation (AFib) care at our Von Karman Ave. office in Newport Beach, CA 92660.',
        lede: 'Our Von Karman office in Newport Beach helps you manage AFib, so you feel better and your stroke risk stays low.',
        title: 'Living well with AFib.',
        text: ['AFib is common, and it is manageable. Our Von Karman team looks for the cause and treats it, along with the heartbeat itself.', 'We explain your stroke risk plainly, and what we can do about it.'],
        extra: { q: 'Can caffeine affect AFib?', a: 'For some patients, yes. Your cardiologist may suggest avoiding caffeine if it seems to trigger your symptoms.' },
        alts: ['Doctor in a white coat talking with a senior patient in the clinic', 'Doctor listening to a patient’s heart with a stethoscope', 'Senior man with a cane holding his chest at home'],
      },
      'newport-superior': {
        meta: 'Atrial fibrillation (AFib) care at our Superior Ave. office in Newport Beach, CA 92663.',
        lede: 'Our Superior Ave. office in Newport Beach finds what is behind your irregular heartbeat and treats it.',
        title: 'Steady your heartbeat, protect your future.',
        text: ['Palpitations, tiredness and breathlessness can all come from AFib. Our Superior Ave. team gets to the cause.', 'We build a plan around your health, from medicine to, where needed, a procedure.'],
        extra: { q: 'What is ablation?', a: 'It is a procedure that treats the source of the abnormal signals. One kind, pulmonary vein isolation ablation, is used when extra signals come from the pulmonary veins. Your cardiologist explains if it fits you.' },
        alts: ['Older man holding his chest while a friend calls for help', 'Senior man with chest discomfort in a striped shirt', 'Cardiologist writing notes beside a blood pressure cuff'],
      },
    },
  },

  // ───────────── Arrhythmia
  {
    slug: 'arrhythmia', title: 'Arrhythmia', topic: 'arrhythmia', category: 'Conditions', evalLabel: 'Arrhythmia evaluation',
    h1: 'Arrhythmia Care', metaName: 'Arrhythmia (Irregular Heartbeat) Treatment',
    metaDesc: 'Board certified cardiologists diagnose and treat arrhythmias: fast, slow or irregular heartbeats. On-site testing in Santa Ana and Newport Beach.',
    eyebrow: 'Heart Condition',
    lede: 'An arrhythmia is a problem with the rhythm or rate of your heartbeat. We find the cause and treat it.',
    alts: ['Cardiologist showing an ECG printout to a young woman', 'Doctor holding an ECG printout in front of a patient with chest electrodes', 'Doctor with a stethoscope checking a young woman’s pulse'],
    whatIs: {
      title: 'When your heartbeat is out of rhythm.',
      text: [
        'Arrhythmia is a general word for a problem with heart rhythm or heart rate. Your heartbeat may be irregular, too fast or too slow.',
        'It can come from anything that disrupts the electrical signals that start from the sinus node, the heart’s natural pacemaker.',
      ],
      sub: {
        title: 'Kinds of arrhythmia',
        text: [
          'Atrial fibrillation, bradycardia (a slow heart rate), tachycardia (a fast heart rate), conduction disorders, premature contractions and ventricular fibrillation.',
          'Some are harmless and some are serious, so a proper check matters.',
        ],
      },
    },
    candidates: {
      title: 'When to have your rhythm checked',
      text: 'Call us if your heartbeat feels unusual, uneven, too fast or too slow.',
      conditionsTitle: 'Possible causes',
      conditions: ['High blood pressure', 'Coronary artery disease', 'Diabetes', 'Obesity', 'Heart problems present from birth', 'Anything that disrupts the sinus node’s signals'],
      symptomsTitle: 'What you may notice',
      symptoms: ['A racing or pounding heartbeat', 'A slow heartbeat', 'An uneven or skipping beat', 'Dizziness', 'Fainting', 'Shortness of breath'],
    },
    treatments: {
      title: 'How arrhythmias are treated',
      text: 'Treatment depends on the kind of arrhythmia and its cause.',
      cards: [
        { title: 'Treat the cause', note: 'Managing high blood pressure and diabetes, and losing weight if needed.' },
        { title: 'Medicine', note: 'Antiarrhythmic medicines restore a regular rhythm. Beta-blockers or calcium channel blockers slow a fast rate. Anticoagulants lower clot risk.' },
        { title: 'Devices', note: 'Pacemakers and defibrillators can be implanted when needed.' },
        { title: 'Catheter ablation', note: 'A catheter delivers heat to destroy the small area of heart tissue causing the arrhythmia.' },
      ],
    },
    path: {
      title: 'How we find the cause',
      text: 'We start with simple tests, and go further only when needed. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We review your symptoms, medical and family history, check your blood pressure and listen to your heart.', icon: 'visit' },
        { label: 'Step 2', title: 'EKG and monitors', text: 'We record your rhythm, including with a Holter monitor if it comes and goes.', icon: 'ecg' },
        { label: 'Step 3', title: 'More testing', text: 'An echocardiogram or treadmill test may follow. Rarely, tests such as a tilt-table test or an EP study are used.', icon: 'tests' },
        { label: 'Step 4', title: 'Your plan', text: 'We explain what we found and build your treatment plan.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call 911',
      text: 'Some rhythm problems are emergencies. Do not wait for an appointment if you have any of these.',
      points: ['Fainting', 'Chest pain', 'Severe shortness of breath', 'A racing heartbeat with dizziness or confusion', E911],
    },
    faqs: [
      { q: 'Is every arrhythmia dangerous?', a: 'No. Many are harmless, but some are serious. That is why we check your rhythm properly.' },
      { q: 'How is an arrhythmia diagnosed?', a: 'We review your history, check your blood pressure and heart, then use tests such as an echocardiogram, a Holter monitor and treadmill testing.' },
      { q: 'Can it be treated?', a: 'Yes. Options include treating the cause, medicine, devices such as pacemakers, and catheter ablation.' },
      { q: 'Are tests done in your office?', a: 'Yes. We have non-invasive diagnostic labs in our practice.' },
    ],
    related: [['Atrial Fibrillation', 'atrial-fibrillation'], ['Arrhythmia Monitoring', 'arrhythmia-monitoring'], ['Pacemakers', 'pacemakers'], ['Heart Palpitations', 'heart-palpitations'], ['Syncope', 'syncope']],
    offices: {
      'santa-ana': {
        meta: 'Arrhythmia care at our Santa Ana office on N. Tustin Avenue, with on-site EKG, heart monitors and a Pacer Clinic for devices.',
        lede: 'Our Santa Ana office finds the cause of a racing, slow or uneven heartbeat, and it is home to our Pacer Clinic.',
        title: 'Rhythm care with device support.',
        text: ['At Santa Ana, we test your rhythm on site with an EKG and monitors. If you need a pacemaker, our Pacer Clinic is in the same office.', 'That makes it easier to stay with one team from diagnosis to follow-up.'],
        extra: { q: 'Do you check pacemakers and defibrillators here?', a: 'Yes. Our Pacer Clinic meets at the Santa Ana office every 4 weeks.' },
        alts: ['Cardiologist showing an ECG printout to a young woman', 'Doctor checking a woman’s pulse during a heart rhythm visit', 'Woman holding her chest while a doctor checks her wrist'],
      },
      'newport-von-karman': {
        meta: 'Arrhythmia care at our Von Karman Ave. office in Newport Beach, CA 92660, with on-site EKG and heart monitors.',
        lede: 'Our Von Karman office in Newport Beach looks at fast, slow and uneven heartbeats, and builds a plan that fits.',
        title: 'Find out why your heart skips.',
        text: ['A fluttering or skipping heart is easy to worry about. Our Von Karman team checks your rhythm with simple, non-invasive tests.', 'Many results are reassuring. When treatment is needed, we explain every option.'],
        extra: { q: 'What is the first test?', a: 'Usually an EKG, which records your heart’s electrical activity. If your symptoms come and go, we may add a Holter or event monitor.' },
        alts: ['Doctor’s notes on an ECG strip beside a heart model', 'Doctor holding an ECG printout in front of a patient with chest electrodes', 'Hand holding a long ECG paper strip beside a patient with electrodes'],
      },
      'newport-superior': {
        meta: 'Arrhythmia care at our Superior Ave. office in Newport Beach, CA 92663, with on-site heart rhythm testing.',
        lede: 'Our Superior Ave. office in Newport Beach tests your heart rhythm and treats the cause of an irregular heartbeat.',
        title: 'Steady answers for an unsteady heartbeat.',
        text: ['Arrhythmias have many causes, from high blood pressure to diabetes. Our Superior Ave. team looks at the whole picture.', 'We treat the cause where we can, and the rhythm itself where we need to.'],
        extra: { q: 'Can lifestyle changes help?', a: 'Often yes. Managing high blood pressure and diabetes, and losing weight if you are overweight, can help your rhythm.' },
        alts: ['Two women looking at an ECG printout at a table', 'Woman with a hand on her chest while the doctor takes her pulse', 'Doctor with a stethoscope checking a young woman’s pulse'],
      },
    },
  },

  // ───────────── Heart attack
  {
    slug: 'heart-attack', title: 'Heart Attack', topic: 'heart attack', category: 'Conditions', evalLabel: 'Heart attack prevention and care',
    h1: 'Heart Attack Care', metaName: 'Heart Attack Prevention and Follow-Up Care',
    metaDesc: 'Know the signs of a heart attack and call 911. Our cardiologists help you prevent one and recover after one. Santa Ana and Newport Beach offices.',
    eyebrow: 'Heart Condition',
    lede: 'A heart attack is an emergency. Our cardiologists help you lower your risk, and care for your heart if you have had one.',
    alts: ['Paramedics and a nurse wheeling a patient on a stretcher', 'Doctor examining a senior man with chest pain on a sofa', 'Paramedic with a patient on a stretcher at an ambulance'],
    whatIs: {
      title: 'What is a heart attack?',
      text: [
        'A heart attack happens when not enough blood reaches the heart muscle. The coronary arteries normally bring oxygen-rich blood, and when that supply runs too low, the muscle starts to die.',
        'The leading cause is coronary artery disease. Untreated heart attacks can be fatal, so anyone with possible symptoms should get medical care right away.',
      ],
      sub: {
        title: 'Risk factors you can change',
        text: [
          'High cholesterol is the main risk factor for coronary artery disease. Smoking, high blood pressure, diabetes, obesity and being inactive all add to the risk. Age is a risk factor we cannot change.',
          'Becoming more active, if you do not exercise enough, is one simple step. We help you with the rest.',
        ],
      },
    },
    candidates: {
      title: 'Know the signs',
      text: 'Symptoms can differ between people. Women may feel discomfort lower in the chest rather than the upper chest.',
      conditionsTitle: 'Risk factors',
      conditions: ['High blood cholesterol', 'Smoking', 'High blood pressure', 'Diabetes', 'Obesity', 'Not enough physical activity', 'Age'],
      symptomsTitle: 'Warning signs',
      symptoms: ['Severe chest pain, heavy pressure or squeezing', 'Pain spreading to the neck, back or arms', 'Shortness of breath', 'Dizziness, cold sweats or nausea', 'Extreme tiredness', 'Indigestion or numbness in the hands'],
    },
    treatments: {
      title: 'Treatment and care after a heart attack',
      text: 'Emergency care comes first. Our role is prevention and long-term care.',
      cards: [
        { title: 'Medicine', note: 'Drugs that dissolve clots, widen arteries or regulate the heart rhythm.' },
        { title: 'Cardiac catheterization', note: 'Non-surgical procedures such as angioplasty and atherectomy widen arteries and improve blood flow.' },
        { title: 'Surgery', note: 'Used when other treatments are not enough, for example bypass surgery or a pacemaker.' },
        { title: 'Prevention', note: 'Reducing the risk factors you can change, with a plan made for you.' },
      ],
    },
    path: {
      title: 'Lower your risk, step by step',
      text: 'Whether you have had a heart attack or want to prevent one, the path starts the same way.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We review your history, risk factors and medicines.', icon: 'visit' },
        { label: 'Step 2', title: 'Heart tests', text: 'An EKG, an echocardiogram or a stress test shows how your heart is doing.', icon: 'ecg' },
        { label: 'Step 3', title: 'Artery check', text: 'If needed, catheterization looks at your coronary arteries.', icon: 'tests' },
        { label: 'Step 4', title: 'Your plan', text: 'We set up treatment and prevention that fit you.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'Call 911 first',
      text: 'If you think you are having a heart attack, do not wait for an appointment, and do not drive yourself.',
      points: ['Chest pain or pressure that is severe, or that does not go away', 'Pain spreading to the neck, back, jaw or arms', 'Shortness of breath, cold sweats or nausea', E911],
    },
    faqs: [
      { q: 'What should I do if I think I am having a heart attack?', a: 'Call 911 right away. Untreated heart attacks can be fatal, so do not wait for an appointment.' },
      { q: 'Do women have different symptoms?', a: 'They can. Women may feel discomfort lower in the chest, rather than in the upper chest.' },
      { q: 'Can a heart attack be prevented?', a: 'Often the risk can be lowered by reducing the factors you can change, such as smoking, inactivity, blood pressure and cholesterol.' },
      { q: 'Do you see patients after a heart attack?', a: 'Yes. Our cardiologists care for your heart afterwards, with tests, medicine and, when needed, procedures.' },
    ],
    related: [['Coronary Artery Disease', 'coronary-artery-disease'], ['Chest Pain', 'chest-pain'], ['Cardiac Catheterization', 'cardiac-catheterization'], ['Stress Testing', 'stress-testing'], ['High Blood Pressure', 'high-blood-pressure']],
    offices: {
      'santa-ana': {
        meta: 'Heart attack prevention and follow-up care at our Santa Ana office. In an emergency, call 911.',
        lede: 'Our Santa Ana office helps you lower your heart attack risk, and cares for your heart afterwards. In an emergency, call 911.',
        title: 'Protect your heart, starting today.',
        text: ['The best heart attack is the one that never happens. Our Santa Ana team checks your risk and helps you lower it.', 'If you have had a heart attack, we follow your recovery with tests and a clear plan.'],
        extra: { q: 'Can your Santa Ana office treat a heart attack?', a: 'No. A heart attack is an emergency, so call 911. Our office helps with prevention, testing and follow-up care.' },
        alts: ['Paramedics and a nurse wheeling a patient on a stretcher', 'Nurse talking with a senior man who is holding his chest', 'Senior man with a hand on his chest talking with a nurse'],
      },
      'newport-von-karman': {
        meta: 'Heart attack prevention and follow-up care at our Von Karman Ave. office in Newport Beach, CA 92660. In an emergency, call 911.',
        lede: 'Our Von Karman office in Newport Beach helps you understand your heart attack risk, and supports your recovery.',
        title: 'Know your risk. Lower it.',
        text: ['Cholesterol, blood pressure, smoking and inactivity all add up. Our Von Karman team looks at yours.', 'We then build a plan you can follow, with tests along the way to see how it is working.'],
        extra: { q: 'Which tests check my heart attack risk?', a: 'Often an EKG, an echocardiogram or a stress test, along with blood tests. Your cardiologist chooses what fits you.' },
        alts: ['Paramedics helping a man with chest pain outdoors', 'Doctor examining a senior man with chest pain on a sofa', 'Man holding his chest in pain on a sofa'],
      },
      'newport-superior': {
        meta: 'Heart attack prevention and follow-up care at our Superior Ave. office in Newport Beach, CA 92663. In an emergency, call 911.',
        lede: 'Our Superior Ave. office in Newport Beach cares for your heart after a heart attack, and helps keep another from happening.',
        title: 'Recovery and prevention, together.',
        text: ['Recovering from a heart attack takes time and support. Our Superior Ave. team sees you for follow-up, medicine and testing.', 'We also help you with the habits that protect your heart for the long run.'],
        extra: { q: 'What does follow-up care include?', a: 'Often medicine, heart tests and a plan for lifestyle changes. Your cardiologist builds it around you.' },
        alts: ['Patient on a stretcher being loaded into an ambulance', 'Paramedics giving CPR with an AED beside an ambulance', 'Paramedic with a patient on a stretcher at an ambulance'],
      },
    },
  },

  // ───────────── Coronary artery disease
  {
    slug: 'coronary-artery-disease', title: 'Coronary Artery Disease', topic: 'coronary artery disease', category: 'Conditions', evalLabel: 'CAD evaluation',
    h1: 'Coronary Artery Disease Care', metaName: 'Coronary Artery Disease (CAD) Treatment',
    metaDesc: 'Board certified cardiologists diagnose and treat coronary artery disease with on-site testing, medicine, lifestyle plans and angioplasty. Santa Ana and Newport Beach.',
    eyebrow: 'Heart Condition',
    lede: 'Coronary artery disease narrows the arteries that feed your heart. We find it early and treat it, to protect you from a heart attack.',
    alts: ['Doctor with a heart model and scan images writing notes', 'Cardiac catheterization angiogram images on screen', 'Patient and doctor at a desk with a heart model and stethoscope'],
    whatIs: {
      title: 'What is coronary artery disease?',
      text: [
        'Coronary artery disease, or CAD, is a leading cause of heart attack. It develops slowly as plaque, made mostly of calcium and cholesterol, builds up on artery walls.',
        'The narrowed arteries can become blocked. This buildup, called atherosclerosis, can also affect arteries elsewhere, such as those serving the brain or the legs.',
      ],
      sub: {
        title: 'Why it needs attention',
        text: [
          'CAD often grows quietly for years. The first sign can be chest pain, or even a heart attack.',
          'The good news is that lifestyle changes, medicine and procedures can all slow it down or open the arteries.',
        ],
      },
    },
    candidates: {
      title: 'Who should be checked',
      text: 'If you have symptoms that could be due to CAD, or risk factors that worry you, book a visit.',
      conditionsTitle: 'Things that raise the risk',
      conditions: ['Smoking', 'A diet high in unhealthy fats', 'Not enough exercise', 'Excess weight', 'High cholesterol or blood pressure', 'Family history'],
      symptomsTitle: 'What you may notice',
      symptoms: ['Chest pain or pressure', 'Shortness of breath', 'Tiredness with activity', 'Pain that spreads to the arm, neck or jaw', 'Often, nothing at all'],
    },
    treatments: {
      title: 'How CAD is treated',
      text: 'Treatment builds from lifestyle changes up to procedures.',
      cards: [
        { title: 'Lifestyle', note: 'A heart-healthy diet, more exercise, weight loss and quitting smoking are the foundation.' },
        { title: 'Medicine', note: 'Statins lower cholesterol, aspirin helps prevent clots, and beta-blockers and ACE inhibitors reduce the heart’s workload.' },
        { title: 'Balloon angioplasty and stents', note: 'For severe narrowing, a balloon widens the artery through cardiac catheterization, and a mesh tube may keep it open.' },
        { title: 'Ongoing care', note: 'Regular checkups, tests and medicine adjustments keep you on track.' },
      ],
    },
    path: {
      title: 'How we find CAD',
      text: 'All of these tests are available at our practice. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We examine you, listen to your heart, and review symptoms and your medical and family history.', icon: 'visit' },
        { label: 'Step 2', title: 'EKG and blood tests', text: 'They show your heart rhythm and risk markers such as cholesterol.', icon: 'ecg' },
        { label: 'Step 3', title: 'Imaging and stress tests', text: 'An echocardiogram, an exercise stress test, a nuclear stress test, or Holter and event monitoring.', icon: 'echo' },
        { label: 'Step 4', title: 'Your plan', text: 'We build a plan that may include lifestyle changes, medicine, or a procedure.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call 911',
      text: 'CAD can cause a heart attack. Do not wait for an appointment if you have any of these.',
      points: ['Chest pain or pressure that is severe or does not go away', 'Pain spreading to the arm, neck or jaw', 'Sudden shortness of breath', E911],
    },
    faqs: [
      { q: 'What causes coronary artery disease?', a: 'Plaque, made mostly of calcium and cholesterol, builds up on the walls of the heart arteries and narrows them.' },
      { q: 'How do you diagnose it?', a: 'We start with a visit and exam, then use tests such as blood tests, an EKG, an echocardiogram, and exercise or nuclear stress tests. These are available at our practice.' },
      { q: 'Can I treat it without surgery?', a: 'Often yes. Lifestyle changes and medicine come first. For severe narrowing, balloon angioplasty with a stent is done through a catheter.' },
      { q: 'Can CAD affect other parts of the body?', a: 'Yes. The same plaque buildup can affect arteries that serve the brain or the legs.' },
    ],
    related: [['Heart Attack', 'heart-attack'], ['Chest Pain', 'chest-pain'], ['Stress Testing', 'stress-testing'], ['Cardiac Catheterization', 'cardiac-catheterization'], ['High Blood Pressure', 'high-blood-pressure']],
    offices: {
      'santa-ana': {
        meta: 'Coronary artery disease (CAD) care at our Santa Ana office, with on-site nuclear stress testing, echo and EKG.',
        lede: 'Our Santa Ana office tests for CAD on site, including nuclear stress tests, then treats it with a plan made for you.',
        title: 'CAD testing, all in Santa Ana.',
        text: ['At Santa Ana, many CAD tests are done in the same office, including the nuclear stress tests that show blood flow to the heart muscle.', 'Your cardiologist then explains what the tests found in plain words.'],
        extra: { q: 'Which stress tests are done at the Santa Ana office?', a: 'Exercise stress tests, stress echocardiograms, and nuclear stress tests such as Lexiscan, exercise and dobutamine Cardiolite.' },
        alts: ['Doctor with a heart model and scan images writing notes', 'Coronary angiogram showing arteries of the heart', 'Cardiologist reviewing results with a male patient'],
      },
      'newport-von-karman': {
        meta: 'Coronary artery disease (CAD) care at our Von Karman Ave. office in Newport Beach, CA 92660.',
        lede: 'Our Von Karman office in Newport Beach looks for narrowed heart arteries and helps you protect your heart.',
        title: 'Keep your heart arteries open.',
        text: ['CAD builds slowly, and early care makes a real difference. Our Von Karman team starts with a visit and simple tests.', 'We often begin with lifestyle changes and medicine, and add procedures only if needed.'],
        extra: { q: 'What is the first step if I am worried about CAD?', a: 'Book a visit. We review your history and symptoms, examine you, and choose tests such as an EKG or an echocardiogram.' },
        alts: ['Doctor explaining a heart model to a patient across a desk', 'Cardiac catheterization angiogram images on screen', 'Doctor and patient with a heart model and clipboard'],
      },
      'newport-superior': {
        meta: 'Coronary artery disease (CAD) care at our Superior Ave. office in Newport Beach, CA 92663.',
        lede: 'Our Superior Ave. office in Newport Beach diagnoses CAD and builds a long-term plan to protect your heart.',
        title: 'A plan to protect your heart.',
        text: ['CAD is a long-term condition, and the best results come from steady care. Our Superior Ave. team stays with you over time.', 'We adjust medicine and lifestyle advice as your tests change.'],
        extra: { q: 'What medicines are used?', a: 'Common ones are statins for cholesterol, aspirin to help prevent clots, and beta-blockers and ACE inhibitors that reduce the heart’s workload. Your cardiologist chooses what is right for you.' },
        alts: ['Cath lab room with two X-ray monitors', 'Gloved hands holding an anatomical heart model', 'Patient and doctor at a desk with a heart model and stethoscope'],
      },
    },
  },

  // ───────────── Congestive heart failure
  {
    slug: 'congestive-heart-failure', title: 'Congestive Heart Failure', topic: 'congestive heart failure', category: 'Conditions', evalLabel: 'Heart failure evaluation',
    h1: 'Heart Failure Care', metaName: 'Congestive Heart Failure Treatment',
    metaDesc: 'Board certified cardiologists find the cause of heart failure and build a personal plan with medicine, lifestyle care and devices. Santa Ana and Newport Beach.',
    eyebrow: 'Heart Condition',
    lede: 'Heart failure means your heart has trouble pumping well enough. We find the cause and build a plan to help you feel better.',
    alts: ['Nurse listening to an older woman’s heart with a stethoscope at home', 'Nurse caring for a senior man resting in bed', 'Nurse taking notes while a patient holds her chest'],
    whatIs: {
      title: 'What is congestive heart failure?',
      text: [
        'Congestive heart failure happens when the heart muscle weakens so much that it cannot pump blood well. Blood can then back up into the limbs, lungs and digestive tract.',
        'It does not mean the heart has stopped. It means the heart needs help, and there are good ways to give it.',
      ],
      sub: {
        title: 'What causes it?',
        text: [
          'It often follows coronary artery disease or high blood pressure. Arrhythmias, heart tumors, valve disorders, structural heart problems and lung disease can also play a part.',
          'Finding the cause is key, because it shapes your treatment.',
        ],
      },
    },
    candidates: {
      title: 'Signs of heart failure',
      text: 'Symptoms vary with the cause and how serious it is. Some people have few or none.',
      conditionsTitle: 'Common causes',
      conditions: ['Coronary artery disease', 'High blood pressure', 'Heart rhythm problems', 'Valve disorders', 'Structural heart problems', 'Lung disease'],
      symptomsTitle: 'What you may notice',
      symptoms: ['Shortness of breath', 'Tiredness', 'Swelling in the arms, legs or belly', 'Palpitations', 'Trouble sleeping', 'Bulging neck veins', 'Loss of appetite or nausea', 'Passing less urine'],
    },
    treatments: {
      title: 'How heart failure is treated',
      text: 'Your plan depends on the cause, your other health conditions, your age and how serious it is.',
      cards: [
        { title: 'Lifestyle', note: 'A heart-healthy diet, more exercise, quitting smoking, limiting alcohol and losing weight if needed.' },
        { title: 'Medicine', note: 'Digoxin helps the heart contract more strongly, ACE inhibitors lower blood pressure, and diuretics help with fluid buildup.' },
        { title: 'Devices', note: 'Pacemakers or defibrillators can support normal heart function when needed.' },
        { title: 'Living with it', note: 'Healthy habits, taking your medicine and watching your symptoms, with treatment adjusted over time.' },
      ],
    },
    path: {
      title: 'How we find the cause',
      text: 'Our labs at each location help our cardiologists find what is behind the problem. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We discuss your symptoms and health, and examine you for signs such as swelling.', icon: 'visit' },
        { label: 'Step 2', title: 'EKG and blood tests', text: 'They look at your rhythm and other markers.', icon: 'ecg' },
        { label: 'Step 3', title: 'Echocardiogram', text: 'An ultrasound shows how well your heart pumps and how the valves work.', icon: 'echo' },
        { label: 'Step 4', title: 'Your plan', text: 'We explain the cause and set up your care and follow-up.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call 911 or us',
      text: 'Heart failure can get worse suddenly. Know when to get help.',
      points: ['Call 911 for severe shortness of breath, chest pain or fainting', 'Call us for fast weight gain or new swelling', 'Call us if breathing gets harder when you lie flat', E911],
    },
    faqs: [
      { q: 'Does heart failure mean my heart stopped?', a: 'No. It means the heart is not pumping as well as it should, and it needs support.' },
      { q: 'What causes it?', a: 'It often follows coronary artery disease or high blood pressure. Arrhythmias, valve problems, structural heart problems and lung disease can also cause it.' },
      { q: 'How is it treated?', a: 'With lifestyle changes, medicines such as ACE inhibitors, diuretics and digoxin, and sometimes pacemakers or defibrillators.' },
      { q: 'Can I live well with it?', a: 'Many people do. Healthy habits, taking your medicines and watching your symptoms are key, and we adjust your plan over time.' },
    ],
    related: [['Shortness of Breath', 'shortness-of-breath'], ['Echocardiogram', 'echocardiogram'], ['High Blood Pressure', 'high-blood-pressure'], ['Pacemakers', 'pacemakers'], ['Coronary Artery Disease', 'coronary-artery-disease']],
    offices: {
      'santa-ana': {
        meta: 'Congestive heart failure care at our Santa Ana office on N. Tustin Avenue, with on-site echo and a Pacer Clinic for devices.',
        lede: 'Our Santa Ana office finds the cause of heart failure on site and supports you with ongoing care, including device checks.',
        title: 'Heart failure care, with device support.',
        text: ['Santa Ana has the testing and the Pacer Clinic in one place. If your treatment includes a pacemaker or defibrillator, it can be checked here.', 'We stay with you over time, and adjust your plan as you change.'],
        extra: { q: 'Can my device be checked at the Santa Ana office?', a: 'Yes. Our Pacer Clinic meets at the Santa Ana office every 4 weeks, with device representatives working with our doctors.' },
        alts: ['Nurse listening to an older woman’s heart with a stethoscope at home', 'Nurse checking a senior man’s heart on a sofa', 'Older woman holding her chest while sitting on a sofa'],
      },
      'newport-von-karman': {
        meta: 'Congestive heart failure care at our Von Karman Ave. office in Newport Beach, CA 92660, with on-site heart testing.',
        lede: 'Our Von Karman office in Newport Beach finds what is weakening your heart and builds a plan you can live with.',
        title: 'Feel better, one step at a time.',
        text: ['Swollen legs, tiredness and breathlessness can wear you down. Our Von Karman team tests your heart to find out why.', 'Then we plan medicine and daily habits that fit your life.'],
        extra: { q: 'What should I track at home?', a: 'Your symptoms, and anything your cardiologist asks you to watch, such as swelling. Tell us about fast changes right away.' },
        alts: ['Nurse comforting an older woman beside a walker', 'Nurse caring for a senior man resting in bed', 'Senior man holding his chest while sitting on a sofa'],
      },
      'newport-superior': {
        meta: 'Congestive heart failure care at our Superior Ave. office in Newport Beach, CA 92663, with on-site heart testing.',
        lede: 'Our Superior Ave. office in Newport Beach helps you manage heart failure with clear steps and regular follow-up.',
        title: 'A steady plan for a tired heart.',
        text: ['Managing heart failure is a team effort. Our Superior Ave. team works with you on medicine, diet, activity and checkups.', 'We keep things simple and explain each change.'],
        extra: { q: 'Which medicines are used for heart failure?', a: 'Commonly ACE inhibitors, diuretics to manage fluid, and digoxin to strengthen contractions. Your cardiologist chooses what fits you.' },
        alts: ['Nurse sitting with an older woman beside a blood pressure monitor', 'Nurse listening to a senior patient’s chest with a stethoscope', 'Nurse taking notes while a patient holds her chest'],
      },
    },
  },

  // ───────────── Varicose veins
  {
    slug: 'varicose-veins', title: 'Varicose Veins', topic: 'varicose veins', category: 'Conditions', evalLabel: 'Vein evaluation',
    h1: 'Varicose Vein Care', metaName: 'Varicose Vein Evaluation and Treatment',
    metaDesc: 'Board certified cardiologists check varicose veins with ultrasound and treat them with compression, sclerotherapy, laser, radiofrequency or phlebectomy. Santa Ana and Newport Beach.',
    eyebrow: 'Heart Condition',
    lede: 'Varicose veins are usually harmless, but they can point to a circulation problem. We check, and treat when needed.',
    alts: ['Technician treating a patient’s leg during a vein visit', 'Close-up of a magnifier over varicose veins on a leg', 'Woman with tired, painful spider veins on her leg'],
    whatIs: {
      title: 'What are varicose veins?',
      text: [
        'Varicose veins are enlarged, swollen, twisted veins that bulge under the skin, most often in the legs. They are common and rarely serious on their own.',
        'But they can signal chronic venous insufficiency, a circulation problem. That is why we recommend an evaluation, even without symptoms.',
      ],
      sub: {
        title: 'Why do they form?',
        text: [
          'Damage to the vein walls or valves causes them. When valves are weak, blood can flow backward and pool, and the vein swells.',
          'Early action may stop it from getting worse.',
        ],
      },
    },
    candidates: {
      title: 'Signs of a circulation problem',
      text: 'If you notice any of these, a check is a good idea. Even without symptoms, an evaluation can help.',
      conditionsTitle: 'What we look for',
      conditions: ['Chronic venous insufficiency', 'Weak vein valves', 'Backward blood flow', 'Damaged vein walls'],
      symptomsTitle: 'What you may notice',
      symptoms: ['Leg pain', 'Swelling in the legs or ankles', 'Itching near a vein', 'Skin color changes', 'Cramps at night', 'Wounds that do not heal'],
    },
    treatments: {
      title: 'How varicose veins are treated',
      text: 'We start with the simplest steps and move on only when needed.',
      cards: [
        { title: 'First steps', items: ['Compression stockings', 'Alternating sitting and standing', 'Raising your feet', 'Regular exercise'] },
        { title: 'Sclerotherapy', note: 'A medicine is injected to close the vein.' },
        { title: 'Laser or radiofrequency', note: 'Heat closes the faulty vein from the inside.' },
        { title: 'Phlebectomy', note: 'The diseased vein is removed.' },
      ],
    },
    path: {
      title: 'How we check your veins',
      text: 'The first steps are simple. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We review your symptoms, medical history and medicines, and examine your legs.', icon: 'visit' },
        { label: 'Step 2', title: 'Blood work', text: 'Blood tests may be done if your doctor thinks they are needed.', icon: 'tests' },
        { label: 'Step 3', title: 'Vascular ultrasound', text: 'A non-invasive scan checks how blood flows through your veins.', icon: 'echo' },
        { label: 'Step 4', title: 'Your plan', text: 'We explain whether simple steps are enough or a procedure would help.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to get help right away',
      text: 'Most varicose veins are not an emergency. But some signs need quick care.',
      points: ['A leg that is suddenly swollen, red, warm or painful', 'Sudden shortness of breath or chest pain', 'A wound on the leg that will not heal', 'Call 911 for breathing trouble or chest pain'],
    },
    faqs: [
      { q: 'Are varicose veins dangerous?', a: 'They are common and rarely serious by themselves. They can signal chronic venous insufficiency, so an evaluation is helpful.' },
      { q: 'Do I need treatment if they do not hurt?', a: 'Not always, but we still recommend an evaluation, because early action may prevent them from worsening.' },
      { q: 'How are they checked?', a: 'With a review of your symptoms and history, a physical exam, possibly blood work, and a painless vascular ultrasound.' },
      { q: 'What treatments do you offer?', a: 'Compression stockings and lifestyle steps first. Then sclerotherapy, laser or radiofrequency treatment, or phlebectomy if needed.' },
    ],
    related: [['Venous Ablations', 'venous-ablations'], ['Arterial / Venous Ultrasound', 'arterial-venous-ultrasound'], ['Leg Pain', 'leg-pain'], ['Peripheral Artery Intervention', 'peripheral-artery-intervention']],
    offices: {
      'santa-ana': {
        meta: 'Varicose vein evaluation at our Santa Ana office on N. Tustin Avenue, with on-site vein ultrasound.',
        lede: 'Our Santa Ana office checks your varicose veins with ultrasound, and tells you if they point to a circulation problem.',
        title: 'Are your varicose veins just surface deep?',
        text: ['Varicose veins are often a look more than a danger. But sometimes they hint at a circulation problem below the skin.', 'Our Santa Ana team uses an ultrasound to see what is going on, then explains your choices.'],
        extra: { q: 'Is the ultrasound done in the Santa Ana office?', a: 'Yes. Vascular ultrasound is done on site. It is painless, takes under an hour and has no downtime.' },
        alts: ['Technician treating a patient’s leg during a vein visit', 'Close-up of a magnifier over varicose veins on a leg', 'Woman with tired, painful spider veins on her leg'],
      },
      'newport-von-karman': {
        meta: 'Varicose vein evaluation at our Von Karman Ave. office in Newport Beach, CA 92660.',
        lede: 'Our Von Karman office in Newport Beach checks your veins and helps with aching, swollen legs.',
        title: 'Relief for heavy, aching legs.',
        text: ['Heavy legs, swelling and night cramps can all come from weak vein valves. Our Von Karman team checks your veins with ultrasound.', 'Then we suggest the simplest treatment that works for you.'],
        extra: { q: 'Will compression stockings help?', a: 'They are often the first step, along with raising your feet and moving regularly. Your cardiologist will advise.' },
        alts: ['Gloved hands examining a patient’s leg for varicose veins', 'Gloved hands checking a knee for vein problems', 'Woman with tired, painful spider veins on her leg'],
      },
      'newport-superior': {
        meta: 'Varicose vein evaluation at our Superior Ave. office in Newport Beach, CA 92663.',
        lede: 'Our Superior Ave. office in Newport Beach looks at varicose veins with care, and treats the ones that need it.',
        title: 'Vein care, from simple steps to procedures.',
        text: ['Not every varicose vein needs a procedure. Our Superior Ave. team starts with simple steps and watches how you do.', 'If a vein needs treatment, we explain the options in plain words.'],
        extra: { q: 'What if I have a leg sore that will not heal?', a: 'A wound that does not heal can signal a circulation problem. Please book a visit soon so we can check.' },
        alts: ['Close-up of a magnifier over varicose veins on a leg', 'Technician treating a patient’s leg during a vein visit', 'Gloved hands examining a patient’s leg for varicose veins'],
      },
    },
  },

  // ───────────── Heart murmur
  {
    slug: 'heart-murmur', title: 'Heart Murmur', topic: 'heart murmur', category: 'Conditions', evalLabel: 'Heart murmur evaluation',
    h1: 'Heart Murmur Care', metaName: 'Heart Murmur Evaluation',
    metaDesc: 'Not every heart murmur is a problem. Our cardiologists find out which ones need care, with on-site testing in Santa Ana and Newport Beach.',
    eyebrow: 'Heart Condition',
    lede: 'A heart murmur is an extra sound in the heartbeat. Many are harmless, and some are not. We find out which one yours is.',
    alts: ['Doctor listening to a patient’s heart with a stethoscope', 'Nurse listening to an older woman’s heart at home', 'Nurse checking a senior man’s heart on a sofa'],
    whatIs: {
      title: 'What is a heart murmur?',
      text: [
        'A heart murmur is an unusual sound made during the heartbeat. Instead of the normal “lub-dup” of the valves, there is a swishing or whooshing noise.',
        'Many murmurs are harmless, but some signal an underlying problem. Some abnormal murmurs cause no other symptoms, so a checkup matters.',
      ],
      sub: {
        title: 'Innocent or abnormal?',
        text: [
          'Innocent murmurs are not caused by a health problem and cause no other symptoms. They need no treatment.',
          'Abnormal murmurs are linked to a condition that needs medical attention, such as a valve problem or a heart defect present from birth.',
        ],
      },
    },
    candidates: {
      title: 'When a murmur needs a closer look',
      text: 'If your doctor hears a murmur, or you have symptoms with it, a cardiology visit helps sort it out.',
      conditionsTitle: 'Possible causes',
      conditions: ['Heart valve stenosis', 'Mitral valve regurgitation', 'Valve calcification', 'Endocarditis', 'Rheumatic fever', 'A hole in the heart (septal defect) or cardiac shunt'],
      symptomsTitle: 'Symptoms to watch for',
      symptoms: ['Bluish lips or fingertips', 'Sudden weight gain or swelling', 'Shortness of breath', 'A chronic cough', 'Heavy sweating', 'Chest pain', 'Dizziness or fainting'],
    },
    treatments: {
      title: 'How murmurs are treated',
      text: 'Many need nothing. When there is a cause, we treat that.',
      cards: [
        { title: 'Innocent murmurs', note: 'No treatment is needed.' },
        { title: 'Medicine', note: 'Abnormal murmurs may be treated with medicines such as anticoagulants, diuretics, ACE inhibitors, statins or beta-blockers. Some patients need only medicine and regular checkups.' },
        { title: 'Valve repair', note: 'Options include balloon valvuloplasty, annuloplasty, and repair of the valve leaflets or supporting structures.' },
        { title: 'Valve replacement', note: 'Mechanical valves last long but need blood thinners. Tissue valves do not, but may wear out sooner. TAVR is a minimally invasive option for some patients.' },
      ],
    },
    path: {
      title: 'How we check a murmur',
      text: 'We start by listening, then look at the heart. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We listen to your heart and talk about your health and symptoms.', icon: 'visit' },
        { label: 'Step 2', title: 'EKG', text: 'It checks the electrical activity of your heart.', icon: 'ecg' },
        { label: 'Step 3', title: 'Echocardiogram', text: 'A heart ultrasound shows the valves and how the blood flows.', icon: 'echo' },
        { label: 'Step 4', title: 'Your plan', text: 'We explain whether the murmur is innocent, or what to do if it is not.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to get help right away',
      text: 'A murmur by itself is not an emergency. These signs need quick care.',
      points: ['Fainting', 'Chest pain', 'Severe shortness of breath', 'Bluish lips or fingertips', E911],
    },
    faqs: [
      { q: 'Is a heart murmur serious?', a: 'Often not. Innocent murmurs are harmless. But some abnormal murmurs point to a problem, so it is worth checking.' },
      { q: 'How is a murmur checked?', a: 'We listen to your heart and review your health, then use tests in our own practice. An echocardiogram is the usual way to look at the valves.' },
      { q: 'Does an innocent murmur need treatment?', a: 'No. Innocent murmurs need no treatment.' },
      { q: 'What if a valve needs fixing?', a: 'Options include medicine, valve repair and valve replacement, including TAVR for some patients. Your cardiologist explains them.' },
    ],
    related: [['Echocardiogram', 'echocardiogram'], ['TAVR', 'tavr'], ['Congestive Heart Failure', 'congestive-heart-failure'], ['Shortness of Breath', 'shortness-of-breath'], ['Syncope', 'syncope']],
    offices: {
      'santa-ana': {
        meta: 'Heart murmur evaluation at our Santa Ana office on N. Tustin Avenue, with on-site echocardiogram and EKG.',
        lede: 'Told you have a heart murmur? Our Santa Ana office checks your heart on site and tells you if it matters.',
        title: 'A murmur, explained.',
        text: ['Hearing the word “murmur” can be worrying. In many people it is harmless. Our Santa Ana team uses an EKG and an ultrasound to find out.', 'You leave knowing what you have and what, if anything, to do.'],
        extra: { q: 'Can the heart ultrasound be done in Santa Ana?', a: 'Yes. Echocardiograms are done on site at our offices.' },
        alts: ['Doctor listening to a patient’s heart with a stethoscope', 'Nurse listening to an older woman’s heart at home', 'Nurse checking a senior man’s heart on a sofa'],
      },
      'newport-von-karman': {
        meta: 'Heart murmur evaluation at our Von Karman Ave. office in Newport Beach, CA 92660.',
        lede: 'Our Von Karman office in Newport Beach looks at whether your heart murmur is innocent or needs care.',
        title: 'Is your murmur innocent?',
        text: ['A murmur is a sound, not a diagnosis. Our Von Karman team looks at the valves and the heart to see what is behind it.', 'If it is innocent, we tell you so. If not, we explain the next step clearly.'],
        extra: { q: 'Do murmurs always cause symptoms?', a: 'No. Some abnormal murmurs cause no other symptoms, which is why a checkup is important.' },
        alts: ['Nurse listening to a senior patient’s chest with a stethoscope', 'Doctor in a white coat talking with a senior patient', 'Doctor talking with a senior patient about his heart'],
      },
      'newport-superior': {
        meta: 'Heart murmur evaluation at our Superior Ave. office in Newport Beach, CA 92663.',
        lede: 'Our Superior Ave. office in Newport Beach checks your heart murmur and plans care if a valve needs help.',
        title: 'Listen closely, then look deeper.',
        text: ['We start by listening to your heart, then look at the valves with ultrasound.', 'If a valve needs treatment, our Superior Ave. team goes over medicine, repair and replacement in simple terms.'],
        extra: { q: 'What can cause a murmur?', a: 'Valve problems such as stenosis or a leaking valve, valve calcification, endocarditis, rheumatic fever, or a heart defect present from birth. Many murmurs have no problem behind them.' },
        alts: ['Doctor checking a young woman’s pulse during a visit', 'Cardiologist writing notes beside a blood pressure cuff', 'Cardiologist reviewing results with a male patient'],
      },
    },
  },
];
