// Procedures: Pacer Clinic, TAVR, Pacemakers, Cardiac Catheterization, Peripheral Artery Intervention, Venous Ablations.
// Photos: Shutterstock (Standard license, Unlimited plan) for the first five. Venous Ablations uses grey placeholders (swap the files).
//  pacer-clinic   santa-ana 2842167657 2145231443 2558930147 | von-karman 2347918377 2307808183 2150733677 | superior 1950532801 2381739655 2045208320
//  pacemakers     santa-ana 2497863755 2621048707 2168553393 | von-karman 2715945689 2301244649 2168320091 | superior 2168553391 2168320089 2168320093
//  tavr           santa-ana 2499183421 2852619987 2852619989 | von-karman 2852619985 2329668457 2500384399 | superior 2644458605 2499183417 2500866941
//  cardiac-cath   santa-ana 2780401351 106279391 1730972062 | von-karman 2340663605 4238450915 2840492101 | superior 2391487887 1831368709 1826783261
//  peripheral     santa-ana 2307529451 2391480403 2262196119 | von-karman 1409112245 2391480391 551728456 | superior 2287558697 1926855575 (grey placeholder)
import type { Def } from './servicesMore';

export const procedureDefs: Def[] = [
  // ───────────── Pacer Clinic (Santa Ana only, per the live site)
  {
    slug: 'pacer-clinic', title: 'Pacer Clinic', topic: 'pacer clinic', category: 'Procedures', evalLabel: 'Quick pacemaker and defibrillator checks',
    h1: 'Pacer Clinic', metaName: 'Pacer Clinic: Pacemaker & Defibrillator Checks',
    metaDesc: 'Quick pacemaker and defibrillator checks at our Santa Ana Pacer Clinic, with device representatives on site. Held every 4 weeks. Call 714-245-1444.',
    eyebrow: 'Device Care',
    lede: 'Our Pacer Clinic gives pacemaker and defibrillator patients a quick, easy check, without the wait of a regular office visit.',
    alts: ['A cardiologist caring for an older patient', 'A doctor listening to an older man’s heart with a stethoscope', 'A doctor in a white coat talking with a patient'],
    whatIs: {
      title: 'A fast check for your heart device.',
      text: [
        'Cardiology Specialists of Orange County runs a Pacer Clinic at its Santa Ana office. It is set up for quick, in-and-out visits, so you do not wait as you would in a busy clinic.',
        'Device representatives work alongside our doctors to check your pacemaker or defibrillator. The clinic meets every 4 weeks.',
      ],
      sub: {
        title: 'Why regular checks matter',
        text: [
          'A device battery slowly drains, and your settings may need to change over time. Regular checks let us adjust the device, or plan a replacement before the battery runs low.',
          'Your device can also store a record of serious rhythm problems. When we review it, we can find and treat them before they cause bigger trouble.',
        ],
      },
    },
    candidates: {
      title: 'Who the Pacer Clinic is for',
      text: 'If you have a pacemaker or an implanted defibrillator, regular checks are part of caring for it.',
      conditionsTitle: 'Devices we check',
      conditions: ['Pacemakers', 'Implantable defibrillators (ICDs)', 'Devices that need new settings', 'Devices with a low battery'],
      symptomsTitle: 'Call us sooner if you notice',
      symptoms: ['Dizziness or fainting', 'A very slow or racing heartbeat', 'New shortness of breath', 'Swelling near the device', 'A device alert or beep'],
    },
    treatments: {
      title: 'What happens at a Pacer Clinic visit',
      text: 'The visit is short and focused on your device.',
      cards: [
        { title: 'Device check', items: ['Battery life', 'Settings and sensing', 'Lead function', 'Stored heart rhythm records'] },
        { title: 'Adjustments', note: 'If a setting needs to change, it can often be done during the same visit with the device representative.' },
        { title: 'Reviewing your records', note: 'The device stores records of serious rhythm events. Your cardiologist reviews them and treats any problem found.' },
        { title: 'Replacement planning', note: 'As the battery drains, we plan any replacement in advance, so it is never a surprise.' },
      ],
    },
    path: {
      title: 'How a visit works',
      text: 'The Pacer Clinic is built to be quick. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Check in', text: 'You arrive for your Pacer Clinic time, with no long office wait.', icon: 'visit' },
        { label: 'Step 2', title: 'Device check', text: 'A device representative connects to your device and reads its data.', icon: 'ecg' },
        { label: 'Step 3', title: 'Doctor review', text: 'Your cardiologist looks at the results and any stored rhythm records.', icon: 'tests' },
        { label: 'Step 4', title: 'Settings and next visit', text: 'We adjust settings if needed and plan your next check.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call us or 911',
      text: 'Do not wait for the next clinic day if something feels wrong.',
      points: ['Call us for new dizziness, a very slow or racing pulse or swelling near the device', 'Call 911 for fainting, chest pain or severe trouble breathing', 'Do not drive yourself in an emergency'],
    },
    faqs: [
      { q: 'How often is the Pacer Clinic held?', a: 'The clinic meets every 4 weeks at our Santa Ana office. Call 714-245-1444 to find your date.' },
      { q: 'Do I need a separate doctor’s appointment?', a: 'The Pacer Clinic is set up for quick device checks, so you avoid the wait of a typical office appointment. Call us if you also want to see your cardiologist about something else.' },
      { q: 'Can Newport Beach patients come?', a: 'The Pacer Clinic is held at our Santa Ana office. Patients from Newport Beach are welcome. Call 714-245-1444 and we will help you plan your visit.' },
      { q: 'Who checks my device?', a: 'Device representatives work alongside our doctors to check, adjust or replace your pacemaker or defibrillator.' },
    ],
    related: [['Pacemakers', 'pacemakers'], ['Arrhythmia Monitoring', 'arrhythmia-monitoring'], ['Arrhythmia', 'arrhythmia'], ['Congestive Heart Failure', 'congestive-heart-failure']],
    only: ['santa-ana'],
    localOverride: { title: 'The Pacer Clinic is in Santa Ana', text: 'The clinic meets every 4 weeks at our Santa Ana office. Patients from Newport Beach and nearby cities are welcome.' },
    offices: {
      'santa-ana': {
        meta: 'Pacer Clinic for pacemaker and defibrillator checks at our Santa Ana office on N. Tustin Avenue. Quick visits every 4 weeks.',
        lede: 'Our Pacer Clinic meets at the Santa Ana office every 4 weeks, so you can get your pacemaker or defibrillator checked in a quick, easy visit.',
        title: 'Your device check, close to home.',
        text: ['The Pacer Clinic is held at our Santa Ana office at 700 N. Tustin Avenue. You come in, the device is checked, and you are on your way.', 'Device representatives work with our cardiologists, so any adjustment can often be made during the same visit.'],
        extra: { q: 'Who can come to the Santa Ana Pacer Clinic?', a: 'Anyone with a pacemaker or defibrillator can come, including people who live in Tustin, Orange, Garden Grove, Costa Mesa and Newport Beach. Call 714-245-1444 first so we can find the next clinic date for you.' },
        alts: ['A caregiver holding an older patient’s hands', 'A doctor holding an older patient’s hands in reassurance', 'A doctor in a white coat speaking with a patient'],
      },
    },
  },

  // ───────────── TAVR
  {
    slug: 'tavr', title: 'TAVR', topic: 'TAVR', category: 'Procedures', evalLabel: 'TAVR evaluation',
    h1: 'TAVR Valve Care', metaName: 'TAVR Aortic Valve Evaluation',
    metaDesc: 'Board certified cardiologists evaluate aortic valve disease and talk with you about TAVR, a catheter-based valve replacement. Santa Ana and Newport Beach offices.',
    eyebrow: 'Valve Care',
    lede: 'TAVR replaces a worn aortic valve without open-heart surgery. Our cardiologists check your valve and explain whether it could be right for you.',
    alts: ['A cardiologist explaining a heart model to a patient', 'A doctor holding a human heart model', 'A doctor holding an anatomical heart model'],
    whatIs: {
      title: 'What is TAVR?',
      text: [
        'TAVR stands for transcatheter aortic valve replacement. A new valve is guided to your heart through a catheter, a thin tube placed in a blood vessel, instead of through open-heart surgery.',
        'It is used when the aortic valve, the door between the heart and the main artery to the body, has become too narrow. Your cardiologist decides if it is a good option for you.',
      ],
      sub: {
        title: 'What is aortic stenosis?',
        text: [
          'Aortic stenosis means the valve does not open fully, so the heart must work harder to push blood out. Over time it can cause breathlessness, chest pain and fainting.',
          'A heart murmur is often the first clue. A heart ultrasound shows how tight the valve is.',
        ],
      },
    },
    candidates: {
      title: 'Who may be a TAVR candidate',
      text: 'Only a heart team can say if TAVR is right for you. The first step is a careful look at your valve.',
      conditionsTitle: 'What we look at',
      conditions: ['How narrow the aortic valve is', 'How well the heart is pumping', 'Your age and overall health', 'Other heart conditions', 'Your own goals'],
      symptomsTitle: 'Signs of a tight valve',
      symptoms: ['Shortness of breath with activity', 'Chest pain or pressure', 'Feeling faint or fainting', 'Feeling very tired', 'A heart murmur'],
    },
    treatments: {
      title: 'How we decide about TAVR',
      text: 'We look at the valve, then talk through every option with you.',
      cards: [
        { title: 'Testing your valve', items: ['Echocardiogram', 'EKG', 'Blood tests', 'Cardiac catheterization, if needed'] },
        { title: 'Medicines and checkups', note: 'A mild valve problem may only need regular checkups and medicine for related problems.' },
        { title: 'Valve replacement', note: 'When the valve is severely narrowed, replacement may be advised. TAVR is one way to do it, and surgery is another.' },
        { title: 'Choosing with you', note: 'We explain the choices, the benefits and the risks, so the decision is yours.' },
      ],
    },
    path: {
      title: 'From first visit to a decision',
      text: 'Here is the usual path when TAVR may be an option.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We talk about your symptoms and health, and listen to your heart.', icon: 'visit' },
        { label: 'Step 2', title: 'Echocardiogram', text: 'An ultrasound shows how the valve opens and how the heart pumps.', icon: 'echo' },
        { label: 'Step 3', title: 'More testing', text: 'We may add other tests to see your arteries and your overall readiness.', icon: 'tests' },
        { label: 'Step 4', title: 'Your plan', text: 'We explain your options, including whether TAVR may help.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to get help right away',
      text: 'A tight valve can cause serious symptoms. Do not wait for an appointment if you have any of these.',
      points: ['Fainting or nearly fainting', 'Chest pain or pressure', 'Severe shortness of breath', 'Call 911, and do not drive yourself'],
    },
    faqs: [
      { q: 'What is TAVR?', a: 'TAVR is transcatheter aortic valve replacement. A new valve is placed through a catheter instead of through open-heart surgery.' },
      { q: 'Am I a candidate for TAVR?', a: 'That depends on your valve, your heart and your overall health. We start with an exam and an echocardiogram, then explain your options.' },
      { q: 'Is surgery the only way to replace a valve?', a: 'No. Valve replacement can be done with surgery or, for some patients, with TAVR. We help you understand both.' },
      { q: 'Where does the procedure take place?', a: 'Your cardiologist will explain where and with which team your procedure would be done.' },
    ],
    related: [['Heart Murmur', 'heart-murmur'], ['Echocardiogram', 'echocardiogram'], ['Congestive Heart Failure', 'congestive-heart-failure'], ['Cardiac Catheterization', 'cardiac-catheterization'], ['Shortness of Breath', 'shortness-of-breath']],
    offices: {
      'santa-ana': {
        meta: 'TAVR and aortic valve evaluation at our Santa Ana office on N. Tustin Avenue, with on-site echocardiogram.',
        lede: 'Short of breath with a known valve problem? Our Santa Ana office can check your aortic valve and talk with you about TAVR.',
        title: 'Your valve, checked in Santa Ana.',
        text: ['A tight aortic valve can slowly wear you down. Our Santa Ana cardiologists start with a visit and an ultrasound of your heart.', 'Then we explain, in plain words, how serious it is and whether TAVR could be an option.'],
        extra: { q: 'Can I have the valve ultrasound at the Santa Ana office?', a: 'Yes. Echocardiograms are done on site at our offices, so the first look at your valve can happen in our own practice.' },
        alts: ['A cardiologist explaining a heart model to a patient', 'A doctor holding a human heart model', 'A doctor holding an anatomical heart model'],
      },
      'newport-von-karman': {
        meta: 'TAVR and aortic valve evaluation at our Von Karman Ave. office in Newport Beach, CA 92660.',
        lede: 'Our Von Karman office in Newport Beach looks closely at your aortic valve and explains whether TAVR is worth considering.',
        title: 'Understand your options for a tight valve.',
        text: ['When the aortic valve narrows, the heart has to push harder. Our Von Karman team checks how far it has gone.', 'You leave with a clear picture of your valve, your choices and the next step.'],
        extra: { q: 'Do I need to bring anything to my visit?', a: 'Bring a list of your medicines, and any past heart test results or reports you have. They help us see how your valve has changed.' },
        alts: ['A doctor holding a human heart model', 'A doctor with an anatomical model of the heart', 'A cardiologist using a heart model to explain a procedure'],
      },
      'newport-superior': {
        meta: 'TAVR and aortic valve evaluation at our Superior Ave. office in Newport Beach, CA 92663.',
        lede: 'Worried about a heart valve? Our Superior Ave. office in Newport Beach checks it and talks with you about TAVR and other choices.',
        title: 'A calm talk about your heart valve.',
        text: ['Hearing that you may need a new valve can be a lot to take in. Our Superior Ave. team goes slowly and explains each step.', 'We look at your valve first, then talk about medicine, surgery and TAVR in simple terms.'],
        extra: { q: 'Can family come to the visit?', a: 'Yes. Many patients bring a family member, which helps when talking through options. Call 949-706-2903 if you have any questions before you come.' },
        alts: ['A doctor showing a heart model to an older patient', 'A cardiologist explaining the heart with a model', 'A cardiologist explaining the heart with a model'],
      },
    },
  },

  // ───────────── Pacemakers
  {
    slug: 'pacemakers', title: 'Pacemakers', topic: 'pacemakers', category: 'Procedures', evalLabel: 'Pacemaker evaluation',
    h1: 'Pacemaker Care', metaName: 'Pacemaker Care',
    metaDesc: 'Board certified cardiologists evaluate slow heartbeats and pacemaker needs, and check devices through our monthly Pacer Clinic. Santa Ana and Newport Beach offices.',
    eyebrow: 'Device Care',
    lede: 'A pacemaker keeps a slow heart beating at a steady pace. We find out if you need one, and we help you care for it for years.',
    alts: ['A smiling doctor showing a pacemaker to an older woman', 'An older man holding a small cardiac device', 'Pacemaker parts and medical tools on a table'],
    whatIs: {
      title: 'What does a pacemaker do?',
      text: [
        'A pacemaker is a small, battery-powered device placed under the skin of the chest. It helps the heart keep a steady, healthy rhythm.',
        'It has two parts: a generator, which holds the battery, and leads, thin wires that carry signals to the heart. Sensors in the leads watch the heart’s own electrical activity.',
      ],
      sub: {
        title: 'Why would a heart need help?',
        text: [
          'The heart’s natural pacemaker is called the sinus node. When it, or the wiring below it, does not work well, the heartbeat can become too slow.',
          'A pacemaker takes over that job when it is needed, and it can send signals when the heart does not.',
        ],
      },
    },
    candidates: {
      title: 'When a pacemaker may be needed',
      text: 'A pacemaker is not for everyone with a slow pulse. A careful look at your rhythm shows who benefits.',
      conditionsTitle: 'Conditions it may help',
      conditions: ['Bradycardia (a slow heartbeat)', 'Heart block', 'Atrial fibrillation with a slow response', 'Heart damage that slows the heartbeat', 'A slow heartbeat caused by needed medicine, such as beta-blockers'],
      symptomsTitle: 'What you may notice',
      symptoms: ['Dizziness or feeling faint', 'Fainting', 'Feeling very tired', 'Shortness of breath', 'A slow pulse'],
    },
    treatments: {
      title: 'Pacemaker care, from testing to checkups',
      text: 'First we confirm that a slow rhythm is the problem. After a pacemaker, we keep checking it.',
      cards: [
        { title: 'Finding the rhythm problem', items: ['EKG', 'Holter or event monitor', 'Echocardiogram', 'Stress testing'] },
        { title: 'Medicine review', note: 'Some medicines slow the heart. We review yours before deciding that a device is the answer.' },
        { title: 'Having a pacemaker', note: 'If you need one, your cardiologist explains the procedure and the recovery in plain words.' },
        { title: 'Regular device checks', note: 'Our Pacer Clinic in Santa Ana meets every 4 weeks for quick device checks, with device representatives on site.' },
      ],
    },
    path: {
      title: 'From slow heartbeat to steady care',
      text: 'Here is the usual path when a pacemaker may be needed.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We talk about your symptoms and check your pulse and your heart.', icon: 'visit' },
        { label: 'Step 2', title: 'EKG and monitor', text: 'We record your heart rhythm, sometimes for a day or longer with a monitor.', icon: 'ecg' },
        { label: 'Step 3', title: 'Your heart ultrasound', text: 'An echocardiogram shows how the heart looks and pumps.', icon: 'echo' },
        { label: 'Step 4', title: 'Your plan', text: 'We explain whether a pacemaker is the right step, and what comes after.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to call 911',
      text: 'A slow heartbeat can be an emergency. Do not wait for an appointment if you have any of these.',
      points: ['Fainting', 'Chest pain', 'Severe shortness of breath', 'A very slow pulse with dizziness or confusion', 'Do not drive yourself. Call 911.'],
    },
    faqs: [
      { q: 'What is a pacemaker?', a: 'It is a small, battery-powered device under the skin of the chest. Its generator and thin wires, called leads, help keep your heartbeat steady.' },
      { q: 'Who might need one?', a: 'Pacemakers may help people with a slow heartbeat (bradycardia), heart block, atrial fibrillation with a slow rate, or heart damage that slows the beat.' },
      { q: 'How is my pacemaker checked?', a: 'Our Pacer Clinic meets every 4 weeks at our Santa Ana office. Device representatives work with our doctors to check, adjust or replace your device.' },
      { q: 'What can the device records show?', a: 'A device can store records of serious rhythm problems. Reviewing them helps us treat problems before they cause major trouble.' },
    ],
    related: [['Pacer Clinic', 'pacer-clinic'], ['Arrhythmia', 'arrhythmia'], ['Arrhythmia Monitoring', 'arrhythmia-monitoring'], ['Atrial Fibrillation', 'atrial-fibrillation'], ['Syncope', 'syncope']],
    offices: {
      'santa-ana': {
        meta: 'Pacemaker evaluation and care at our Santa Ana office, home of our Pacer Clinic for device checks every 4 weeks.',
        lede: 'Our Santa Ana office finds out if you need a pacemaker, and it is also home to our Pacer Clinic for quick device checks.',
        title: 'Pacemaker care, all in one place.',
        text: ['The Santa Ana office is where our Pacer Clinic meets every 4 weeks, so your pacemaker checks happen close to your cardiologist.', 'Whether you are asking if you need a pacemaker, or already have one, our team starts with your rhythm.'],
        extra: { q: 'Do you check pacemakers at the Santa Ana office?', a: 'Yes. Our Pacer Clinic is held at the Santa Ana office every 4 weeks, with device representatives working alongside our doctors.' },
        alts: ['A smiling doctor showing a pacemaker to an older woman', 'A smiling cardiologist holding a pacemaker', 'Medical items for a pacemaker check on a table'],
      },
      'newport-von-karman': {
        meta: 'Pacemaker evaluation at our Von Karman Ave. office in Newport Beach, CA 92660, with on-site rhythm testing.',
        lede: 'A slow pulse, or feeling faint? Our Von Karman office in Newport Beach checks your rhythm and tells you if a pacemaker would help.',
        title: 'Is a slow heartbeat holding you back?',
        text: ['A slow heartbeat can make you tired, dizzy or faint. Our Von Karman team records your rhythm to see what is going on.', 'If a pacemaker could help, we explain how it works and what to expect, with no rush.'],
        extra: { q: 'I have a pacemaker. Where do I get it checked?', a: 'Our Pacer Clinic is at our Santa Ana office, 700 N. Tustin Avenue, every 4 weeks. Call 714-245-1444 to find your date. You can still see us at Von Karman for your other heart care.' },
        alts: ['A happy older man showing his cardiac device', 'An older man holding a small cardiac stimulator', 'Medical equipment laid out on a desk'],
      },
      'newport-superior': {
        meta: 'Pacemaker evaluation at our Superior Ave. office in Newport Beach, CA 92663, with on-site heart testing.',
        lede: 'Our Superior Ave. office in Newport Beach helps you understand a slow heartbeat, and tells you if a pacemaker is right for you.',
        title: 'Clear answers about pacemakers.',
        text: ['Pacemakers help many people, but not everyone with a slow pulse needs one. Our Superior Ave. team makes sure the answer fits you.', 'We look at your rhythm, your medicines and your heart, then explain your options.'],
        extra: { q: 'Can medicine cause a slow heartbeat?', a: 'Yes. Some medicines, such as beta-blockers, can slow the heart. We review yours, so we do not suggest a device when a medicine change is the answer.' },
        alts: ['Pacemaker parts and medical tools on a table', 'Medical tools laid out for a device check', 'A chest X-ray and pacemaker items on a desk'],
      },
    },
  },

  // ───────────── Cardiac catheterization
  {
    slug: 'cardiac-catheterization', title: 'Cardiac Catheterization', topic: 'cardiac catheterization', category: 'Procedures', evalLabel: 'Catheterization evaluation',
    h1: 'Cardiac Catheterization', metaName: 'Cardiac Catheterization',
    metaDesc: 'Board certified interventional cardiologists use cardiac catheterization to find blocked arteries and treat them. Santa Ana and Newport Beach offices.',
    eyebrow: 'Procedure Care',
    lede: 'Cardiac catheterization lets your cardiologist see inside your heart and arteries, find blockages, and sometimes open them in the same visit.',
    alts: ['Imaging equipment in a cardiac catheterization lab', 'A doctor and nurse with a patient in a cath lab', 'A cardiologist in a modern cath lab'],
    whatIs: {
      title: 'What is cardiac catheterization?',
      text: [
        'It is a procedure that shows how well your heart is working. A thin tube called a catheter is guided through a small opening in an artery, with live X-ray pictures to show the way.',
        'Contrast dye may be used for an angiogram, which helps show blockages in the arteries of the heart.',
      ],
      sub: {
        title: 'More than a test',
        text: [
          'The same procedure can be used to treat problems. Procedures such as angioplasty and stents can be done during a catheterization.',
          'Your cardiologist explains beforehand what we are looking for, and what we may do if we find it.',
        ],
      },
    },
    candidates: {
      title: 'Why catheterization may be advised',
      text: 'Your cardiologist suggests it when other tests are not enough, or when a problem needs treatment.',
      conditionsTitle: 'What it can show or do',
      conditions: ['Find blockages in the heart arteries', 'Measure pressure and oxygen levels in the heart', 'Check how well the heart pumps', 'Look at the heart valves', 'Find heart abnormalities', 'Take a small sample of heart tissue, if needed'],
      symptomsTitle: 'Symptoms that may lead to it',
      symptoms: ['Chest pain or pressure', 'Shortness of breath', 'An abnormal stress test', 'Signs of a heart attack', 'Unexplained tiredness'],
    },
    treatments: {
      title: 'What catheterization can do',
      text: 'It works as both a way to see and a way to treat.',
      cards: [
        { title: 'Seeing', items: ['Angiogram of the heart arteries', 'Heart pressures and oxygen levels', 'Pumping strength', 'Valve checks'] },
        { title: 'Balloon angioplasty', note: 'A tiny balloon widens a narrowed artery so blood flows better.' },
        { title: 'Stent', note: 'A small mesh tube may be placed to keep the artery open.' },
        { title: 'Atherectomy', note: 'In some cases a catheter tool removes plaque from the artery wall.' },
      ],
    },
    path: {
      title: 'Before, during and after',
      text: 'Here is the usual path for a catheterization.',
      steps: [
        { label: 'Step 1', title: 'Getting ready', text: 'You may need to avoid eating or drinking for at least six hours, and your medicine times may change.', icon: 'visit' },
        { label: 'Step 2', title: 'During the procedure', text: 'You are awake, with a medicine in an IV to help you relax and a local numbing medicine. It takes about an hour.', icon: 'ecg' },
        { label: 'Step 3', title: 'Recovery', text: 'You are watched in a recovery area while the opening in the artery heals.', icon: 'tests' },
        { label: 'Step 4', title: 'Going home', text: 'Many people go home the same day. Some stay overnight. We explain your results and your plan.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'Know the risks and the signs',
      text: 'Like any procedure, catheterization has risks. Your cardiologist goes over them with you before you decide.',
      points: ['Tell us about allergies, especially to contrast dye', 'Tell us about all your medicines', 'After the procedure, call us about bleeding, swelling or pain where the catheter went in', 'Call 911 for chest pain, trouble breathing or fainting'],
    },
    faqs: [
      { q: 'Is cardiac catheterization painful?', a: 'You are awake but relaxed, with a numbing medicine where the catheter goes in. Most people feel pressure, not pain.' },
      { q: 'How long does it take?', a: 'The procedure usually takes about an hour. You are then watched in a recovery area.' },
      { q: 'Can I eat before it?', a: 'You may need to avoid eating or drinking for at least six hours. Your care team will tell you exactly what to do.' },
      { q: 'Can I go home afterwards?', a: 'Often yes, the same day. Some people stay in the hospital. Your cardiologist will explain what to expect for you.' },
    ],
    related: [['Coronary Artery Disease', 'coronary-artery-disease'], ['Heart Attack', 'heart-attack'], ['Chest Pain', 'chest-pain'], ['Stress Testing', 'stress-testing'], ['Peripheral Artery Intervention', 'peripheral-artery-intervention']],
    offices: {
      'santa-ana': {
        meta: 'Cardiac catheterization evaluation at our Santa Ana office. We plan your procedure, explain every step, and follow up after.',
        lede: 'Our Santa Ana cardiologists explain why a catheterization may help, plan it with you, and follow up after.',
        title: 'Know what to expect, before you go.',
        text: ['A catheterization can feel scary the first time. At our Santa Ana office, we start with a visit and the on-site tests that tell us if it is needed.', 'We explain the steps, the preparation and the recovery, so there are no surprises.'],
        extra: { q: 'What tests come before catheterization?', a: 'Often an EKG, an echocardiogram or a stress test. These can be done on site at our offices, and they help your cardiologist decide if a catheterization is the right next step.' },
        alts: ['Imaging equipment in a cardiac catheterization lab', 'A doctor and nurse with a patient in a cath lab', 'A modern cath lab with monitors and a care team'],
      },
      'newport-von-karman': {
        meta: 'Cardiac catheterization evaluation at our Von Karman Ave. office in Newport Beach, CA 92660.',
        lede: 'Our Von Karman office in Newport Beach helps you decide if a catheterization is right, and prepares you for it.',
        title: 'A clear plan for your heart procedure.',
        text: ['If your tests point to a blocked artery, a catheterization lets us see it and sometimes fix it.', 'Our Von Karman team walks you through how it works, who does what, and how you will feel afterwards.'],
        extra: { q: 'Should I stop any medicine before the procedure?', a: 'Sometimes the timing of medicines changes before the procedure. Never stop a medicine on your own. Your care team will tell you exactly what to do.' },
        alts: ['A team of doctors working in a bright procedure room', 'Close-up of a catheter procedure with the doctor’s hands', 'A surgeon’s hands guiding a catheter'],
      },
      'newport-superior': {
        meta: 'Cardiac catheterization evaluation at our Superior Ave. office in Newport Beach, CA 92663.',
        lede: 'Our Superior Ave. office in Newport Beach explains what a heart catheterization finds, and what happens if it finds a blockage.',
        title: 'See inside your heart, safely.',
        text: ['Cardiac catheterization gives us a live picture of your heart arteries. It can answer questions that other tests cannot.', 'Our Superior Ave. team makes sure you understand the plan before you say yes.'],
        extra: { q: 'What if a blockage is found?', a: 'In some cases it can be treated during the same procedure, for example with a balloon and a stent. Your cardiologist explains these choices with you ahead of time.' },
        alts: ['An angiogram X-ray of the heart’s arteries', 'A cardiologist in blue gloves using catheter tubes', 'A cardiologist working with catheter tubes on a patient'],
      },
    },
  },

  // ───────────── Peripheral artery intervention
  {
    slug: 'peripheral-artery-intervention', title: 'Peripheral Artery Intervention', topic: 'peripheral artery intervention', category: 'Procedures', evalLabel: 'Artery evaluation',
    h1: 'Peripheral Artery Care', metaName: 'Peripheral Artery Intervention',
    metaDesc: 'Board certified cardiologists open narrowed or blocked leg, carotid and kidney arteries with minimally invasive procedures. Santa Ana and Newport Beach offices.',
    eyebrow: 'Vascular Care',
    lede: 'Narrowed arteries outside the heart can cause leg pain and raise the risk of stroke. We open them with minimally invasive treatment.',
    alts: ['A surgeon preparing a leg for a vascular procedure', 'Angiogram X-ray images of leg arteries', 'A diagram of peripheral artery angioplasty'],
    whatIs: {
      title: 'What is peripheral artery intervention?',
      text: [
        'Arteries outside the heart can narrow or become blocked, most often from plaque buildup called atherosclerosis. Peripheral artery intervention opens them again.',
        'It uses catheterization, a minimally invasive approach, and can help prevent stroke, kidney failure and peripheral artery disease from getting worse.',
      ],
      sub: {
        title: 'Which arteries can be treated?',
        text: [
          'Leg and foot arteries (peripheral artery disease), carotid arteries in the neck, which carry blood to the brain, and renal arteries, which feed the kidneys.',
          'Narrowed leg arteries cause pain when walking. Narrowed carotid arteries raise stroke risk. Narrowed kidney arteries can threaten kidney function.',
        ],
      },
    },
    candidates: {
      title: 'Who may need an artery procedure',
      text: 'Many people start with medicine and lifestyle changes. A procedure may follow if blood flow is still too low.',
      conditionsTitle: 'What we check',
      conditions: ['Peripheral artery disease in the legs and feet', 'Carotid artery disease', 'Renal (kidney) artery narrowing', 'Plaque buildup (atherosclerosis)'],
      symptomsTitle: 'What you may notice',
      symptoms: ['Leg pain or cramps when walking', 'Cold feet or legs', 'Sores on the feet that heal slowly', 'Numbness or weakness in the legs', 'High blood pressure that is hard to control'],
    },
    treatments: {
      title: 'Ways we open a blocked artery',
      text: 'We use the least invasive approach that works for you.',
      cards: [
        { title: 'Balloon angioplasty', note: 'The most common procedure. A tiny balloon widens the artery, and a stent may be left in place to keep it open.' },
        { title: 'Atherectomy', note: 'A catheter tool cuts plaque away from the artery wall.' },
        { title: 'Medicine and lifestyle', items: ['Walking programs', 'Cholesterol and blood pressure care', 'Quitting smoking', 'Medicines to protect the arteries'] },
        { title: 'Testing first', items: ['Arterial ultrasound', 'Pressure checks in the legs', 'Angiogram, if needed'] },
      ],
    },
    path: {
      title: 'From leg pain to an open artery',
      text: 'Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We talk about your pain, your walking and your health, and check the pulses in your legs.', icon: 'visit' },
        { label: 'Step 2', title: 'Ultrasound', text: 'An ultrasound shows how blood moves through your arteries.', icon: 'echo' },
        { label: 'Step 3', title: 'Treatment plan', text: 'We explain options, from medicine to a catheter procedure.', icon: 'plan' },
        { label: 'Step 4', title: 'Follow-up', text: 'After treatment, we check your blood flow and keep your arteries healthy.', icon: 'tests' },
      ],
    },
    safety: {
      title: 'When to get help right away',
      text: 'Some artery problems are emergencies. Do not wait if you have any of these.',
      points: ['A leg that suddenly turns cold, pale or very painful', 'Sudden weakness, trouble speaking or face drooping (stroke signs)', 'A foot sore that is getting worse or looks infected', 'Call 911 for stroke signs'],
    },
    faqs: [
      { q: 'What causes narrowed arteries?', a: 'Most often it is atherosclerosis, a buildup of plaque on the artery walls.' },
      { q: 'Is it surgery?', a: 'It is a minimally invasive procedure that uses a catheter. A balloon or another tool opens the artery through a small opening in a blood vessel.' },
      { q: 'Can it prevent a stroke?', a: 'Opening a narrowed carotid artery can help lower stroke risk. Your cardiologist explains if that applies to you.' },
      { q: 'What happens before the procedure?', a: 'We usually do an ultrasound and other tests first, so we know exactly where the narrowing is.' },
    ],
    related: [['Arterial / Venous Ultrasound', 'arterial-venous-ultrasound'], ['Leg Pain', 'leg-pain'], ['Cardiac Catheterization', 'cardiac-catheterization'], ['Coronary Artery Disease', 'coronary-artery-disease'], ['High Blood Pressure', 'high-blood-pressure']],
    offices: {
      'santa-ana': {
        meta: 'Peripheral artery evaluation and treatment at our Santa Ana office, with on-site arterial ultrasound.',
        lede: 'Leg pain when you walk can mean a blocked artery. Our Santa Ana office checks your blood flow and treats the cause.',
        title: 'Walk without leg pain again.',
        text: ['When leg arteries narrow, walking can hurt. Our Santa Ana team starts with a visit and an ultrasound to see your blood flow.', 'If an artery needs opening, we explain the procedure and what recovery looks like.'],
        extra: { q: 'Can I have the ultrasound at the Santa Ana office?', a: 'Yes. Vascular testing is done on site at our offices. It is painless and takes under an hour.' },
        alts: ['A surgeon preparing a leg for a vascular procedure', 'Angiogram X-ray images of leg arteries before and after angioplasty', 'A diagram of peripheral artery angioplasty'],
      },
      'newport-von-karman': {
        meta: 'Peripheral artery evaluation and treatment at our Von Karman Ave. office in Newport Beach, CA 92660.',
        lede: 'Our Von Karman office in Newport Beach looks at the arteries in your legs, neck and kidneys, and opens the ones that are blocked.',
        title: 'Healthy arteries, head to toe.',
        text: ['Plaque does not only build up in the heart. It can narrow arteries in the legs, the neck and the kidneys.', 'Our Von Karman team checks where blood flow is low and builds a plan to improve it.'],
        extra: { q: 'Which arteries do you treat?', a: 'We evaluate and treat narrowed arteries in the legs and feet, the carotid arteries in the neck, and the renal arteries that feed the kidneys.' },
        alts: ['A vascular surgeon performing an artery procedure', 'An angiogram X-ray showing leg arteries', 'Doctors performing a vascular procedure on a leg'],
      },
      'newport-superior': {
        meta: 'Peripheral artery evaluation and treatment at our Superior Ave. office in Newport Beach, CA 92663.',
        lede: 'Cold feet, slow-healing sores or leg cramps? Our Superior Ave. office in Newport Beach checks if blocked arteries are the cause.',
        title: 'Answers for tired, painful legs.',
        text: ['Leg pain is easy to blame on age. But it can come from narrowed arteries, and that can be treated.', 'Our Superior Ave. team finds out which it is and explains your options in plain words.'],
        extra: { q: 'Do I need a procedure right away?', a: 'Not always. Many people start with walking programs, medicine and risk-factor care. A procedure is considered when blood flow is still too low.' },
        alts: ['A doctor working on a patient’s foot during a catheter procedure', 'A doctor in blue gloves examining a patient’s leg', 'Ultrasound probe being used to check blood flow in the leg'],
      },
    },
  },

  // ───────────── Venous ablations
  {
    slug: 'venous-ablations', title: 'Venous Ablations', topic: 'venous ablations', category: 'Procedures', evalLabel: 'Vein evaluation',
    h1: 'Varicose Vein Treatment', metaName: 'Venous Ablation for Varicose Veins',
    metaDesc: 'Board certified cardiologists treat varicose veins with radiofrequency ablation, MOCA and ultrasound-guided foam sclerotherapy. Santa Ana and Newport Beach offices.',
    eyebrow: 'Vein Care',
    lede: 'Venous ablation closes a faulty vein from the inside, so blood moves through healthier veins. It is a common way to treat varicose veins.',
    alts: ['Technician performing a vascular ultrasound on a patient’s leg', 'Close-up of an ultrasound probe on a patient’s leg', 'Gloved hands examining a patient’s leg for varicose veins'],
    whatIs: {
      title: 'What is a venous ablation?',
      text: [
        'A venous ablation is a treatment for varicose veins. It seals a damaged vein, so blood flows through other, healthier veins instead.',
        'We offer radiofrequency ablation, mechanochemical endovenous ablation (MOCA) and ultrasound-guided foam sclerotherapy.',
      ],
      sub: {
        title: 'Three ways to close a vein',
        text: [
          'Radiofrequency ablation uses the heat of radio waves to collapse the vein. MOCA uses a rotating catheter and an injected medicine instead of heat.',
          'Foam sclerotherapy needs no catheter. A foam medicine is injected into the vein, guided by ultrasound.',
        ],
      },
    },
    candidates: {
      title: 'Who may need a vein treatment',
      text: 'Varicose veins are common and often harmless, but they can point to a circulation problem called chronic venous insufficiency.',
      conditionsTitle: 'What we look for',
      conditions: ['Varicose veins', 'Chronic venous insufficiency', 'Weak or damaged vein valves', 'Backward blood flow in leg veins'],
      symptomsTitle: 'What you may notice',
      symptoms: ['Leg pain or heaviness', 'Swelling in the legs or ankles', 'Itching near a vein', 'Skin color changes', 'Cramps at night', 'Sores that do not heal'],
    },
    treatments: {
      title: 'Choosing your treatment',
      text: 'Your cardiologist picks the method that fits your veins.',
      cards: [
        { title: 'Radiofrequency ablation', note: 'Radio wave heat makes the faulty vein collapse and close.' },
        { title: 'MOCA', note: 'A rotating catheter and an injected medicine close the vein without heat.' },
        { title: 'Foam sclerotherapy', note: 'An ultrasound-guided injection of foam, with no catheter.' },
        { title: 'Before treatment', items: ['Leg ultrasound to map blood flow', 'Review of symptoms and medicines', 'Compression stockings and exercise as a first step'] },
      ],
    },
    path: {
      title: 'What to expect',
      text: 'Here is the usual path from first visit to recovery.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We review your symptoms, health history and medicines, and examine your legs.', icon: 'visit' },
        { label: 'Step 2', title: 'Vein ultrasound', text: 'A painless ultrasound shows how blood flows through your leg veins.', icon: 'echo' },
        { label: 'Step 3', title: 'Your treatment', text: 'The faulty vein is closed with the method chosen for you.', icon: 'tests' },
        { label: 'Step 4', title: 'Recovery', text: 'You wear compression stockings for about a week and avoid hard exercise for a short time.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'What to know and when to call',
      text: 'Blood is rerouted through healthier veins after treatment. New varicose veins can still appear over time.',
      points: ['Call us for increasing pain, redness or swelling after treatment', 'Call 911 for sudden shortness of breath or chest pain', 'A hot, swollen, painful leg needs a check the same day', 'Keep follow-up visits'],
    },
    faqs: [
      { q: 'Is venous ablation painful?', a: 'It is done with local numbing. Most people feel little during the treatment. Your cardiologist explains what you may feel.' },
      { q: 'How long is recovery?', a: 'Many people wear compression stockings for about a week and avoid strenuous exercise for a short time. Your cardiologist gives exact advice.' },
      { q: 'Can varicose veins come back?', a: 'The treated vein stays closed, but new varicose veins can develop over time.' },
      { q: 'Do I need a test first?', a: 'Yes. A non-invasive vascular ultrasound checks blood flow through your veins before treatment.' },
    ],
    related: [['Varicose Veins', 'varicose-veins'], ['Arterial / Venous Ultrasound', 'arterial-venous-ultrasound'], ['Leg Pain', 'leg-pain'], ['Peripheral Artery Intervention', 'peripheral-artery-intervention']],
    offices: {
      'santa-ana': {
        meta: 'Venous ablation and varicose vein treatment at our Santa Ana office on N. Tustin Avenue, with on-site vein ultrasound.',
        lede: 'Aching, swollen legs from varicose veins? Our Santa Ana office maps your veins with ultrasound and closes the faulty ones.',
        title: 'Lighter legs, starting in Santa Ana.',
        text: ['Varicose veins can make legs heavy, sore and swollen. Our Santa Ana team starts with an ultrasound to see which veins are failing.', 'Then we explain which treatment fits you, and how you will feel afterwards.'],
        extra: { q: 'Can I have the vein ultrasound at the Santa Ana office?', a: 'Yes. Vascular ultrasound is done on site at our offices. It is painless and has no downtime.' },
        alts: ['Technician performing a vascular ultrasound on a patient’s leg', 'Close-up of an ultrasound probe on a patient’s leg', 'Gloved hands examining a patient’s leg for varicose veins'],
      },
      'newport-von-karman': {
        meta: 'Venous ablation and varicose vein treatment at our Von Karman Ave. office in Newport Beach, CA 92660.',
        lede: 'Our Von Karman office in Newport Beach treats varicose veins at the source, so blood flows through healthier veins.',
        title: 'Treat the vein, not just the look.',
        text: ['Varicose veins are more than a look. They can signal a circulation problem called chronic venous insufficiency.', 'Our Von Karman team checks your blood flow first, then closes the faulty vein with the method that suits you.'],
        extra: { q: 'What is chronic venous insufficiency?', a: 'It means the valves in your leg veins do not work well, so blood pools in the legs. Varicose veins can be a sign of it, which is why we check blood flow with ultrasound.' },
        alts: ['Doctor scanning a patient’s arm with an ultrasound probe', 'Middle-aged man having a vascular ultrasound exam', 'Technician treating a patient’s leg during a vein visit'],
      },
      'newport-superior': {
        meta: 'Venous ablation and varicose vein treatment at our Superior Ave. office in Newport Beach, CA 92663.',
        lede: 'Our Superior Ave. office in Newport Beach offers radiofrequency, MOCA and foam treatments for varicose veins.',
        title: 'Choose the right vein treatment.',
        text: ['No single vein treatment fits everyone. Our Superior Ave. team offers radiofrequency ablation, MOCA and ultrasound-guided foam.', 'We look at your veins, your health and your goals, then recommend one.'],
        extra: { q: 'Will I need compression stockings?', a: 'Often yes, for about a week after treatment. Your cardiologist will tell you what to wear and for how long.' },
        alts: ['Ultrasound probe being used to check blood flow', 'Tablet showing vascular ultrasound images', 'Close-up of a magnifier over varicose veins on a leg'],
      },
    },
  },
];
