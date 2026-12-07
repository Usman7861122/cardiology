// Diagnostic Testing: Labs and Tests, Remote Patient Monitoring, Echocardiogram, Stress Testing, Arterial/Venous Ultrasound, Arrhythmia Monitoring.
// Photos: all grey placeholders for now (Shutterstock download limit reached). Swap the files in public/images/services/<slug>/<office>/, keep the names.
// Live-site facts used: all offices do stress echo, echo, treadmill, Holter, event monitoring and vascular screening; the Santa Ana office
// also has nuclear imaging (Lexiscan, exercise and dobutamine Cardiolite) and ECP therapy. Remote Patient Monitoring is "coming soon" on the live site:
// its text here is general and needs the client's details.
import type { Def } from './servicesMore';

const PH = (s: string): [string, string, string] => [`Placeholder photo: ${s}`, `Placeholder photo: ${s}`, `Placeholder photo: ${s}`];

export const diagnosticDefs: Def[] = [
  // ───────────── Labs and tests
  {
    slug: 'labs-and-tests', title: 'Labs and Tests', topic: 'heart tests', category: 'Diagnostic Testing', evalLabel: 'On-site heart testing',
    h1: 'Heart Testing', metaName: 'Heart Testing and Cardiac Labs',
    metaDesc: 'Non-invasive heart tests done in our own offices: echocardiogram, stress testing, Holter and event monitors, and vascular screening. Santa Ana and Newport Beach.',
    eyebrow: 'Diagnostic Testing',
    lede: 'Most of our heart tests are done in our own offices, so answers start sooner and you do not have to go somewhere else.',
    alts: ['Nurse preparing a patient’s arm for a blood draw', 'Gloved hand labeling a blood sample tube', 'Doctor showing test results to a patient on a tablet'],
    whatIs: {
      title: 'Heart tests, done where you see your doctor.',
      text: [
        'Cardiology Specialists of Orange County offers non-invasive cardiac testing at all of its offices. These tests do not need needles or surgery, and many are done in under an hour.',
        'They include echocardiograms, stress echocardiograms, treadmill testing, Holter monitoring, event monitoring and vascular screening.',
      ],
      sub: {
        title: 'More at our Santa Ana office',
        text: [
          'The Santa Ana office also has nuclear imaging, which shows how well blood flows through the heart muscle and can find areas that are not getting enough blood.',
          'It also offers external counterpulsation (ECP) therapy for patients with chronic stable angina who are not candidates for intervention or revascularization.',
        ],
      },
    },
    candidates: {
      title: 'Who needs heart testing',
      text: 'Your cardiologist chooses tests based on your symptoms and your history. You do not have to pick them yourself.',
      conditionsTitle: 'Tests we do',
      conditions: ['Echocardiogram', 'Stress echocardiogram', 'Treadmill testing', 'Holter monitoring', 'Event monitoring', 'Vascular screening', 'Nuclear stress testing (Santa Ana)'],
      symptomsTitle: 'Reasons for testing',
      symptoms: ['Chest pain', 'Shortness of breath', 'Palpitations', 'Dizziness or fainting', 'Leg pain or swelling', 'Checking if a treatment is working'],
    },
    treatments: {
      title: 'The tests, in simple words',
      text: 'Each test answers a different question about your heart.',
      cards: [
        { title: 'See the heart', items: ['Echocardiogram', 'Stress echocardiogram'] },
        { title: 'Test it under effort', items: ['Treadmill testing', 'Nuclear stress testing (Santa Ana)'] },
        { title: 'Record the rhythm', items: ['Holter monitor', 'Event monitor'] },
        { title: 'Check blood flow in vessels', items: ['Arterial and venous ultrasound', 'Vascular screening'] },
      ],
    },
    path: {
      title: 'How testing works',
      text: 'The steps are simple. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'Your cardiologist listens to your symptoms and chooses the tests that fit.', icon: 'visit' },
        { label: 'Step 2', title: 'Your test', text: 'Most tests are done on site, often on the same visit.', icon: 'tests' },
        { label: 'Step 3', title: 'Your results', text: 'Your cardiologist reviews the pictures and numbers with you.', icon: 'ecg' },
        { label: 'Step 4', title: 'Your plan', text: 'We explain what comes next, if anything.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When not to wait for a test',
      text: 'Some symptoms need emergency care first. Do not wait for testing if you have any of these.',
      points: ['Sudden, severe or crushing chest pain', 'Severe trouble breathing', 'Fainting with chest pain', 'Signs of a stroke', 'Call 911. Do not drive yourself.'],
    },
    faqs: [
      { q: 'Are the tests done in your offices?', a: 'Yes. Non-invasive cardiac testing is done at all of our offices.' },
      { q: 'Which tests are only in Santa Ana?', a: 'Nuclear imaging, including Lexiscan, exercise and dobutamine stress Cardiolite, and ECP therapy are offered at our Santa Ana office.' },
      { q: 'Do I need to prepare?', a: 'It depends on the test. Call the office when you book, and we will tell you what to do, such as what to wear or whether to avoid eating.' },
      { q: 'Who reads my results?', a: 'Your cardiologist reviews them and explains what they mean for you.' },
    ],
    related: [['Echocardiogram', 'echocardiogram'], ['Stress Testing', 'stress-testing'], ['Arrhythmia Monitoring', 'arrhythmia-monitoring'], ['Arterial / Venous Ultrasound', 'arterial-venous-ultrasound'], ['Remote Patient Monitoring', 'remote-patient-monitoring']],
    special: { locationId: 'santa-ana', label: 'ECP therapy' },
    offices: {
      'santa-ana': {
        meta: 'Heart testing at our Santa Ana office, including nuclear imaging, echocardiograms, stress tests and heart monitors.',
        lede: 'Our Santa Ana office has the widest range of tests, including nuclear imaging, all in one place.',
        title: 'The full range of heart tests.',
        text: ['Santa Ana is where we offer nuclear imaging, along with all the tests done at our other offices.', 'That means many patients can go from visit to answers without leaving our building.'],
        extra: { q: 'What is nuclear imaging?', a: 'It shows how well blood flows through the heart muscle and can find areas that are not getting enough blood. At Santa Ana we offer Lexiscan, exercise and dobutamine stress Cardiolite.' },
        alts: ['Nurse preparing a patient’s arm for a blood draw', 'Gloved hands drawing blood from a patient’s arm', 'Technician holding a rack of blood sample tubes in the lab'],
      },
      'newport-von-karman': {
        meta: 'Heart testing at our Von Karman Ave. office in Newport Beach, CA 92660: echo, stress echo, treadmill and heart monitors.',
        lede: 'Our Von Karman office in Newport Beach does your everyday heart tests on site, from echocardiograms to monitors.',
        title: 'Everyday heart tests, close to work.',
        text: ['At Von Karman we do echocardiograms, stress echocardiograms, treadmill tests and heart monitors in our own practice.', 'If you need nuclear imaging, we can arrange it at our Santa Ana office.'],
        extra: { q: 'Can I get a heart monitor at the Von Karman office?', a: 'Yes. Holter and event monitoring are available at all of our offices. Your cardiologist will tell you which one fits your symptoms.' },
        alts: ['Lab technician loading samples into a blood analysis machine', 'Gloved hand labeling a blood sample tube', 'Doctor reviewing lab results with a patient at her desk'],
      },
      'newport-superior': {
        meta: 'Heart testing at our Superior Ave. office in Newport Beach, CA 92663: echo, stress echo, treadmill and heart monitors.',
        lede: 'Our Superior Ave. office in Newport Beach offers on-site heart tests, so most patients get answers in one place.',
        title: 'Answers without a trip across town.',
        text: ['Superior Ave. offers echocardiograms, stress echocardiograms, treadmill tests, heart monitors and vascular screening.', 'Tests that need nuclear imaging can be arranged at our Santa Ana office.'],
        extra: { q: 'Is vascular screening offered at the Superior Ave. office?', a: 'Yes. Non-invasive vascular screening is offered at all of our offices.' },
        alts: ['Doctor pointing to results on a computer while talking with a patient', 'Nurse drawing blood from a patient while a doctor looks on', 'Doctor showing test results to a patient on a tablet'],
      },
    },
  },

  // ───────────── Remote patient monitoring
  {
    slug: 'remote-patient-monitoring', title: 'Remote Patient Monitoring', topic: 'remote monitoring', category: 'Diagnostic Testing', evalLabel: 'Remote monitoring options',
    h1: 'Remote Heart Monitoring', metaName: 'Remote Patient Monitoring',
    metaDesc: 'Stay connected to your cardiologist between visits with remote patient monitoring. Ask our Santa Ana and Newport Beach offices which options fit you.',
    eyebrow: 'Diagnostic Testing',
    lede: 'Remote monitoring lets your care team see readings from home, so problems can be noticed between visits.',
    alts: ['Doctor checking a patient wearing a smartwatch on a tablet', 'Two women on a tablet video call with a cardiologist', 'Senior man checking a wrist blood pressure monitor'],
    whatIs: {
      title: 'Care that follows you home.',
      text: [
        'Remote patient monitoring means a device at home or on your body sends health readings to your care team. It can include heart rhythm, blood pressure and other numbers.',
        'Ask our team which remote options are right for you. We will explain how readings are sent, who looks at them, and when we will call.',
      ],
      sub: {
        title: 'How it fits with other care',
        text: [
          'Remote monitoring works alongside your visits, not instead of them. It gives your cardiologist more information about how you do day to day.',
          'Our arrhythmia monitors, such as Holter and event monitors, are one example of heart tracking you do away from the office.',
        ],
      },
    },
    candidates: {
      title: 'Who may benefit',
      text: 'Remote monitoring is often most useful when your condition changes over time or needs close follow-up.',
      conditionsTitle: 'Good fits may include',
      conditions: ['Heart rhythm problems', 'High blood pressure', 'Heart failure', 'Pacemaker or defibrillator care', 'Recovery after a heart procedure'],
      symptomsTitle: 'Reasons to ask',
      symptoms: ['You want closer follow-up between visits', 'Symptoms come and go', 'Your medicine is being adjusted', 'Travel to the office is hard'],
    },
    treatments: {
      title: 'What can be monitored',
      text: 'The right tool depends on your condition. Your cardiologist will advise.',
      cards: [
        { title: 'Heart rhythm', items: ['Holter monitor (24 to 72 hours)', 'Event monitor', 'Mobile cardiac outpatient telemetry'] },
        { title: 'Blood pressure', note: 'Home readings help show how well your treatment is working.' },
        { title: 'Heart devices', note: 'Pacemaker and defibrillator data can be reviewed in our Pacer Clinic.' },
        { title: 'Your questions', note: 'Call us to ask what is available for your situation.' },
      ],
    },
    path: {
      title: 'How remote care works',
      text: 'Here is the usual path. Details depend on the tool chosen for you.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We decide together if remote monitoring makes sense for you.', icon: 'visit' },
        { label: 'Step 2', title: 'Getting set up', text: 'We show you how to use the device at home.', icon: 'tests' },
        { label: 'Step 3', title: 'Readings sent', text: 'Your readings reach your care team for review.', icon: 'ecg' },
        { label: 'Step 4', title: 'Your plan', text: 'We adjust your care when the readings show a change.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'Monitoring is not an emergency service',
      text: 'Readings are not watched every minute. Do not wait for a callback if you feel very unwell.',
      points: ['Call 911 for chest pain, severe breathlessness or fainting', 'Call us if your readings or symptoms change', 'Do not stop medicine without asking us'],
    },
    faqs: [
      { q: 'What is remote patient monitoring?', a: 'It means a device sends your health readings to your care team from home, so changes can be noticed between visits.' },
      { q: 'Which options do you offer?', a: 'Please call your nearest office. We will explain what is available for your condition.' },
      { q: 'Is it the same as a Holter monitor?', a: 'A Holter monitor is one kind of heart monitor you wear at home. Remote monitoring is a wider idea that can include other devices.' },
      { q: 'Does it replace my visits?', a: 'No. It adds to your care and gives your cardiologist more to work with.' },
    ],
    related: [['Arrhythmia Monitoring', 'arrhythmia-monitoring'], ['Pacer Clinic', 'pacer-clinic'], ['High Blood Pressure', 'high-blood-pressure'], ['Congestive Heart Failure', 'congestive-heart-failure'], ['Labs and Tests', 'labs-and-tests']],
    offices: {
      'santa-ana': {
        meta: 'Remote patient monitoring options at our Santa Ana office. Ask how readings from home can reach your cardiologist.',
        lede: 'Our Santa Ana office can explain how remote monitoring keeps your cardiologist in touch between visits.',
        title: 'Your heart care, between visits.',
        text: ['Much can happen between appointments. Remote monitoring gives your Santa Ana care team a way to follow along.', 'It can sit alongside our Pacer Clinic device checks for patients with a pacemaker or defibrillator.'],
        extra: { q: 'Can remote monitoring work with my pacemaker?', a: 'Pacemaker checks are done at our Pacer Clinic in Santa Ana. Ask us whether remote options also fit your device.' },
        alts: ['Doctor checking a patient wearing a smartwatch on a tablet', 'Woman in bed checking heart readings on her smartwatch', 'Senior woman and caregiver on a video call with a doctor on a tablet'],
      },
      'newport-von-karman': {
        meta: 'Remote patient monitoring options at our Von Karman Ave. office in Newport Beach, CA 92660.',
        lede: 'Busy schedule? Our Von Karman office can explain how remote monitoring cuts down on trips while keeping you safe.',
        title: 'Close follow-up that fits your day.',
        text: ['Not every check needs a trip to the office. Remote readings can give your Von Karman cardiologist the picture from home.', 'We still see you in person when it matters most.'],
        extra: { q: 'Will I still need office visits?', a: 'Yes. Remote monitoring adds to your visits. Your cardiologist will tell you how often to come in.' },
        alts: ['Woman on a video visit with a doctor on her phone', 'Two women on a tablet video call with a cardiologist', 'Woman on a phone video call with her care team at home'],
      },
      'newport-superior': {
        meta: 'Remote patient monitoring options at our Superior Ave. office in Newport Beach, CA 92663.',
        lede: 'Our Superior Ave. office can show you how home readings help your cardiologist care for you.',
        title: 'Know your numbers, share them easily.',
        text: ['Blood pressure, heart rhythm and other numbers tell a story over time. Remote monitoring helps your Superior Ave. team see it.', 'We explain what is tracked, and what we will do when a number changes.'],
        extra: { q: 'Who looks at my readings?', a: 'Your care team reviews them. Ask us, when you are set up, how and when we will contact you about changes.' },
        alts: ['Senior man wearing a blood pressure cuff at home', 'Woman on a sofa with a blood pressure cuff on her arm', 'Senior man checking a wrist blood pressure monitor'],
      },
    },
  },

  // ───────────── Echocardiogram
  {
    slug: 'echocardiogram', title: 'Echocardiogram', topic: 'echocardiogram', category: 'Diagnostic Testing', evalLabel: 'Echocardiogram testing',
    h1: 'Echocardiogram', metaName: 'Echocardiogram (Heart Ultrasound)',
    metaDesc: 'A painless heart ultrasound that shows how your heart looks and works, done in our own offices in Santa Ana and Newport Beach. Call or book online.',
    eyebrow: 'Diagnostic Testing',
    lede: 'An echocardiogram uses sound waves to make moving pictures of your heart, with no needles and no radiation.',
    alts: ['Cardiologist performing an echocardiogram on a patient in the exam room', 'Patient lying on the exam table during a heart ultrasound', 'Heart model next to ultrasound printouts on a clipboard'],
    whatIs: {
      title: 'A moving picture of your heart.',
      text: [
        'An echocardiogram is a heart ultrasound. It uses high-frequency sound waves to make images of your heart on a monitor.',
        'A trained technician moves a probe, called a transducer, over your chest. The sound waves bounce off the heart, and a computer turns the echoes into pictures. You cannot hear or feel the sound.',
      ],
      sub: {
        title: 'Three kinds of echo',
        text: [
          'A transthoracic echo is the routine kind, with the probe on your chest. A transesophageal echo passes the probe down the throat for clearer pictures when a chest scan is not clear enough.',
          'A stress echo takes pictures while your heart works harder, either on a treadmill or after a medicine that acts like exercise.',
        ],
      },
    },
    candidates: {
      title: 'Why you may need an echocardiogram',
      text: 'It is often one of the first tests when a heart problem is possible.',
      conditionsTitle: 'What it can show',
      conditions: ['Size and shape of the heart', 'Thickness of the heart walls', 'How well the heart pumps', 'Health of the heart valves', 'The lining around the heart', 'Blood clots, holes between chambers, or growths'],
      symptomsTitle: 'Common reasons',
      symptoms: ['Shortness of breath', 'Chest pain', 'A heart murmur', 'Swelling in the legs', 'Fainting', 'Checking a known heart condition'],
    },
    treatments: {
      title: 'Types of echocardiogram',
      text: 'Your cardiologist picks the one that answers your question.',
      cards: [
        { title: 'Transthoracic', note: 'The routine, non-invasive test. The probe rests on your chest.' },
        { title: 'Transesophageal', note: 'The probe goes down the throat for sharper images when a chest scan is not clear.' },
        { title: 'Stress echocardiogram', note: 'Pictures at rest and after exercise or an exercise-like medicine.' },
        { title: 'Your results', note: 'Your cardiologist reviews the images and explains them in plain words.' },
      ],
    },
    path: {
      title: 'What happens during the test',
      text: 'Here is the usual path. Call us for any preparation advice before your visit.',
      steps: [
        { label: 'Step 1', title: 'Getting ready', text: 'You lie on an exam table. Small patches may be placed on your chest.', icon: 'visit' },
        { label: 'Step 2', title: 'The scan', text: 'A technician moves the probe over your chest, with gel on the skin, and records images.', icon: 'echo' },
        { label: 'Step 3', title: 'Review', text: 'Your cardiologist studies the pictures and measurements.', icon: 'ecg' },
        { label: 'Step 4', title: 'Your plan', text: 'We explain what the pictures show and what comes next.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When to get help right away',
      text: 'An echocardiogram is a planned test. Do not wait for one if you have any of these.',
      points: ['Sudden, severe chest pain', 'Severe shortness of breath', 'Fainting', 'Call 911. Do not drive yourself.'],
    },
    faqs: [
      { q: 'Does an echocardiogram hurt?', a: 'No. The sound waves cannot be felt. The probe may press lightly on your chest.' },
      { q: 'Is there radiation?', a: 'No. An echocardiogram uses sound waves, not X-rays.' },
      { q: 'Do I need to prepare?', a: 'Call the office when you book. We will tell you if anything is needed for your type of echo.' },
      { q: 'When do I get results?', a: 'Your cardiologist reviews the images and explains them to you. Ask us at booking how and when results are shared.' },
    ],
    related: [['Stress Testing', 'stress-testing'], ['Heart Murmur', 'heart-murmur'], ['Congestive Heart Failure', 'congestive-heart-failure'], ['Shortness of Breath', 'shortness-of-breath'], ['Labs and Tests', 'labs-and-tests']],
    offices: {
      'santa-ana': {
        meta: 'Echocardiogram (heart ultrasound) at our Santa Ana office on N. Tustin Avenue, with other advanced testing on site.',
        lede: 'Get your heart ultrasound at our Santa Ana office, where more advanced testing is also on site.',
        title: 'Heart ultrasound in Santa Ana.',
        text: ['Our Santa Ana office does echocardiograms on site, including stress echoes. It is also our office with the widest range of tests.', 'That helps when one test leads to another, because they can often be done in the same place.'],
        extra: { q: 'Can a stress echo be done in Santa Ana?', a: 'Yes. Stress echocardiograms are done at our offices. Your cardiologist will tell you if exercise or a medicine is the better fit.' },
        alts: ['Cardiologist performing an echocardiogram on a patient in the exam room', 'Technician guiding an ultrasound probe over a patient’s chest', 'Heart ultrasound image shown on an echocardiogram monitor'],
      },
      'newport-von-karman': {
        meta: 'Echocardiogram (heart ultrasound) at our Von Karman Ave. office in Newport Beach, CA 92660.',
        lede: 'Our Von Karman office in Newport Beach does heart ultrasounds on site, so you can get your pictures without a long trip.',
        title: 'A close look at your heart, in Newport Beach.',
        text: ['At Von Karman, a trained technician records your echocardiogram and your cardiologist reads it.', 'It is a gentle test, and most people find it very easy.'],
        extra: { q: 'How long does it take?', a: 'Many echocardiograms take under an hour. Call us at 949-753-9150 to ask about your exact test.' },
        alts: ['Doctor performing an echocardiogram with an ultrasound probe', 'Patient lying on the exam table during a heart ultrasound', 'Doctor holding an ultrasound probe on a patient’s chest'],
      },
      'newport-superior': {
        meta: 'Echocardiogram (heart ultrasound) at our Superior Ave. office in Newport Beach, CA 92663.',
        lede: 'Our Superior Ave. office in Newport Beach offers heart ultrasounds as part of a full on-site heart check.',
        title: 'Pictures of your heart, with answers.',
        text: ['Our Superior Ave. team records and explains your echocardiogram. We show you what the pictures mean in plain words.', 'If another test would help, we can often do it at the same office.'],
        extra: { q: 'Can I see my pictures?', a: 'Ask your cardiologist. Many patients find it helpful when the doctor points out the heart and valves on the screen.' },
        alts: ['Cardiac ultrasound with color Doppler on an echocardiogram screen', 'Gloved hand holding an ultrasound probe against a patient’s chest', 'Heart model next to ultrasound printouts on a clipboard'],
      },
    },
  },

  // ───────────── Stress testing
  {
    slug: 'stress-testing', title: 'Stress Testing', topic: 'stress testing', category: 'Diagnostic Testing', evalLabel: 'Stress testing',
    h1: 'Stress Testing', metaName: 'Heart Stress Testing',
    metaDesc: 'Exercise, stress echo and nuclear stress tests show how your heart works under demand. Santa Ana and Newport Beach offices. Call or book online.',
    eyebrow: 'Diagnostic Testing',
    lede: 'A stress test shows how your heart behaves when it has to work harder, so we can find problems that do not show at rest.',
    alts: ['Patient on a treadmill during a cardiac stress test with a technician at the monitor', 'ECG electrode suction cups placed on a patient’s chest', 'Doctor reading an ECG strip while a patient rests on an exam table'],
    whatIs: {
      title: 'How does your heart work under pressure?',
      text: [
        'A stress test shows how well your heart works when it needs more blood. We raise your heart rate with exercise, or with a medicine if you cannot exercise.',
        'Our board certified cardiologists offer several types, and they help you choose the one that fits.',
      ],
      sub: {
        title: 'Five kinds of stress test',
        text: [
          'An exercise stress test has you walk on a treadmill while an EKG and a blood pressure cuff watch your heart. A stress echocardiogram takes ultrasound pictures at rest and again after walking.',
          'Nuclear stress tests use a low-radioactivity tracer. They come as exercise Cardiolite, Lexiscan Cardiolite (a medicine increases blood flow) and dobutamine Cardiolite, for patients who cannot exercise.',
        ],
      },
    },
    candidates: {
      title: 'When a stress test may be advised',
      text: 'Your doctor may suggest one for symptoms, or to see whether a treatment is working.',
      conditionsTitle: 'What it can help with',
      conditions: ['Finding poor blood flow to the heart', 'Checking heart rhythm under effort', 'Seeing how well you handle exercise', 'Checking if a treatment plan is working'],
      symptomsTitle: 'Common reasons',
      symptoms: ['Chest pain', 'Heart palpitations', 'Arrhythmia', 'Shortness of breath', 'Low tolerance for exercise'],
    },
    treatments: {
      title: 'Choosing a stress test',
      text: 'Your cardiologist matches the test to your symptoms and your ability to exercise.',
      cards: [
        { title: 'Exercise stress test', note: 'A treadmill walk at rising intensity, with EKG and blood pressure monitoring.' },
        { title: 'Stress echocardiogram', note: 'Ultrasound pictures at rest and after walking, to compare how the heart pumps.' },
        { title: 'Nuclear stress (Cardiolite)', note: 'A tracer and a special camera find areas of the heart with poor blood supply. Available at our Santa Ana office.' },
        { title: 'If you cannot exercise', note: 'Lexiscan or dobutamine can make the heart work as if you were exercising.' },
      ],
    },
    path: {
      title: 'What happens at a stress test',
      text: 'The steps depend on the test. Here is the usual path.',
      steps: [
        { label: 'Step 1', title: 'Getting ready', text: 'We attach EKG patches and a blood pressure cuff. We tell you in advance how to prepare.', icon: 'visit' },
        { label: 'Step 2', title: 'Stress', text: 'You walk on a treadmill, or receive a medicine that makes the heart work harder.', icon: 'ecg' },
        { label: 'Step 3', title: 'Pictures', text: 'Some tests add ultrasound or nuclear pictures of the heart.', icon: 'echo' },
        { label: 'Step 4', title: 'Your results', text: 'Your cardiologist reviews the test and explains what it means.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'Tell us before and during the test',
      text: 'Stress tests are done under medical watch. Speak up if you feel unwell at any time.',
      points: ['Tell us right away about chest pain, dizziness or severe breathlessness during the test', 'Tell us about all your medicines and allergies', 'If you have chest pain at rest, call 911 first'],
    },
    faqs: [
      { q: 'What if I cannot walk on a treadmill?', a: 'A medicine, such as Lexiscan or dobutamine, can make your heart work as if you were exercising. Your cardiologist will advise.' },
      { q: 'Is a nuclear test safe?', a: 'It uses a low-radioactivity tracer. Your cardiologist will explain why it is advised and what to expect.' },
      { q: 'How do I prepare?', a: 'Our team will give you instructions when you book, because they depend on the test. Call us if you are unsure.' },
      { q: 'Which office has nuclear testing?', a: 'Nuclear imaging is offered at our Santa Ana office. Exercise and stress echo testing are done at all of our offices.' },
    ],
    related: [['Echocardiogram', 'echocardiogram'], ['Chest Pain', 'chest-pain'], ['Coronary Artery Disease', 'coronary-artery-disease'], ['Heart Palpitations', 'heart-palpitations'], ['Labs and Tests', 'labs-and-tests']],
    offices: {
      'santa-ana': {
        meta: 'Stress testing at our Santa Ana office, including nuclear Cardiolite, Lexiscan, dobutamine, stress echo and treadmill tests.',
        lede: 'Our Santa Ana office offers every kind of stress test we do, including nuclear imaging.',
        title: 'Every stress test option, in one office.',
        text: ['At Santa Ana we do treadmill testing and stress echoes. We also offer nuclear stress tests: exercise, Lexiscan and dobutamine Cardiolite.', 'That means patients who cannot exercise can still be tested here.'],
        extra: { q: 'How long do nuclear images take?', a: 'For exercise Cardiolite, imaging takes about 30 minutes after the tracer. Call 714-245-1444 for how long your whole visit will be.' },
        alts: ['Patient on a treadmill during a cardiac stress test with a technician at the monitor', 'Patient wearing a breathing mask on a treadmill while a technician checks the results', 'Cardiologist reviewing test results with a smiling patient'],
      },
      'newport-von-karman': {
        meta: 'Stress testing at our Von Karman Ave. office in Newport Beach, CA 92660: treadmill and stress echocardiogram.',
        lede: 'Our Von Karman office in Newport Beach does treadmill tests and stress echocardiograms on site.',
        title: 'Find out how your heart handles effort.',
        text: ['At Von Karman we do exercise stress tests and stress echocardiograms, so many patients can be tested in one place.', 'If you need a nuclear test, we can arrange it at our Santa Ana office.'],
        extra: { q: 'What should I wear?', a: 'Comfortable clothes and walking shoes. We will confirm any other advice, such as eating or medicines, when you book.' },
        alts: ['Technician attaching ECG electrodes to a patient before a treadmill test', 'ECG electrode suction cups placed on a patient’s chest', 'Hand writing notes on an ECG paper printout'],
      },
      'newport-superior': {
        meta: 'Stress testing at our Superior Ave. office in Newport Beach, CA 92663: treadmill and stress echocardiogram.',
        lede: 'Our Superior Ave. office in Newport Beach does stress tests on site, with clear instructions before you come.',
        title: 'A stress test with no guesswork.',
        text: ['Superior Ave. offers exercise stress tests and stress echocardiograms. We explain every step before we begin.', 'A nuclear stress test, if you need one, can be arranged at our Santa Ana office.'],
        extra: { q: 'Is a stress test safe?', a: 'It is done under medical watch, with EKG and blood pressure monitoring. Your cardiologist decides if it is right for you.' },
        alts: ['Patient with ECG electrodes standing beside a technician checking the time', 'Gloved hands placing ECG electrodes on a patient’s chest', 'Doctor reading an ECG strip while a patient rests on an exam table'],
      },
    },
  },

  // ───────────── Arterial / venous ultrasound
  {
    slug: 'arterial-venous-ultrasound', title: 'Arterial / Venous Ultrasound', topic: 'vascular ultrasound', category: 'Diagnostic Testing', evalLabel: 'Vascular ultrasound',
    h1: 'Vascular Ultrasound', metaName: 'Arterial and Venous Ultrasound',
    metaDesc: 'A painless ultrasound that shows how blood moves through your arteries and veins. On site in Santa Ana and Newport Beach, under an hour, no downtime.',
    eyebrow: 'Diagnostic Testing',
    lede: 'A painless ultrasound shows how blood moves through your arteries and veins, and finds blockages and circulation problems.',
    alts: ['Technician performing a vascular ultrasound on a patient's leg', 'Middle-aged man having a vascular ultrasound exam', 'Senior man lying on a hospital bed for a vascular scan'],
    whatIs: {
      title: 'See how your blood flows.',
      text: [
        'Arterial and venous ultrasound is a non-invasive test that examines how blood moves through your blood vessels. A technician moves a probe over your skin, and a computer turns the echoes into moving images of arteries and veins.',
        'A Doppler part of the test estimates how fast the blood is flowing.',
      ],
      sub: {
        title: 'What can it find?',
        text: [
          'It can help confirm or rule out deep vein thrombosis (DVT), peripheral artery disease, chronic venous insufficiency, carotid artery disease, coronary artery disease and aneurysm.',
          'It is also used to look at varicose veins, to help decide whether angioplasty and stenting are needed, and to check vessels after those procedures.',
        ],
      },
    },
    candidates: {
      title: 'Why you may need this ultrasound',
      text: 'Your cardiologist may suggest it when symptoms point to a blood flow problem.',
      conditionsTitle: 'Conditions it helps with',
      conditions: ['Deep vein thrombosis (DVT)', 'Peripheral artery disease', 'Chronic venous insufficiency', 'Carotid artery disease', 'Aneurysm', 'Varicose veins'],
      symptomsTitle: 'Common reasons',
      symptoms: ['Leg pain or cramps', 'Swelling in one or both legs', 'Varicose veins', 'Cold or discolored feet', 'Checking vessels after a procedure'],
    },
    treatments: {
      title: 'What the results can lead to',
      text: 'The ultrasound is a guide. Your cardiologist explains what the pictures mean and what, if anything, comes next.',
      cards: [
        { title: 'Normal results', note: 'Good news, and we look for other causes if you still have symptoms.' },
        { title: 'Narrowed arteries', note: 'Treatment may include medicine, lifestyle changes, or a procedure to open the artery.' },
        { title: 'Vein problems', note: 'Treatment may include compression stockings, or a procedure such as venous ablation.' },
        { title: 'Blood clots', note: 'A clot found in a vein needs prompt treatment, and we guide you on what to do.' },
      ],
    },
    path: {
      title: 'What happens during the test',
      text: 'It is done in the office, is painless and takes under an hour.',
      steps: [
        { label: 'Step 1', title: 'Getting ready', text: 'You lie comfortably. No special preparation is listed for this test, but call us to check.', icon: 'visit' },
        { label: 'Step 2', title: 'Gel and probe', text: 'A technician puts gel on your skin and moves the probe over the area being checked.', icon: 'echo' },
        { label: 'Step 3', title: 'Review', text: 'Your cardiologist looks at the images and findings.', icon: 'ecg' },
        { label: 'Step 4', title: 'Your plan', text: 'We give you recommendations. There is no downtime, so you can go about your day unless told otherwise.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'When not to wait',
      text: 'A swollen, painful leg can be a blood clot. Do not wait for a routine appointment if you have any of these.',
      points: ['A leg that is suddenly swollen, red, warm or painful', 'Sudden shortness of breath or chest pain', 'A leg that turns cold, pale or very painful', 'Call 911 for breathing trouble or chest pain'],
    },
    faqs: [
      { q: 'Is the test painful?', a: 'No. It is painless. A gel is put on your skin and a probe is moved over it.' },
      { q: 'How long does it take?', a: 'Under an hour. There is no downtime afterwards.' },
      { q: 'Do I need to prepare?', a: 'No specific preparation is listed for this test, but please call the office to confirm for your visit.' },
      { q: 'Who reviews the images?', a: 'Your cardiologist reviews the findings and explains them with recommendations.' },
    ],
    related: [['Peripheral Artery Intervention', 'peripheral-artery-intervention'], ['Venous Ablations', 'venous-ablations'], ['Varicose Veins', 'varicose-veins'], ['Leg Pain', 'leg-pain'], ['Labs and Tests', 'labs-and-tests']],
    offices: {
      'santa-ana': {
        meta: 'Arterial and venous ultrasound at our Santa Ana office on N. Tustin Avenue. Painless, under an hour, no downtime.',
        lede: 'Our Santa Ana office checks blood flow in your arteries and veins with a painless ultrasound, on site.',
        title: 'Blood flow answers in Santa Ana.',
        text: ['Leg pain, swelling or varicose veins all raise one question: how is the blood moving? Our Santa Ana office answers it with ultrasound.', 'The test is done in the office, takes under an hour and has no downtime.'],
        extra: { q: 'Can I drive home after the test?', a: 'Yes. There is no downtime, and most people go back to normal activities unless the cardiologist advises otherwise.' },
        alts: ['Technician performing a vascular ultrasound on a patient's leg', 'Doctor scanning a patient's arm with an ultrasound probe', 'Vascular ultrasound screen and probe during a scan'],
      },
      'newport-von-karman': {
        meta: 'Arterial and venous ultrasound at our Von Karman Ave. office in Newport Beach, CA 92660.',
        lede: 'Our Von Karman office in Newport Beach looks at the arteries and veins in your legs and neck with ultrasound.',
        title: 'See your circulation clearly.',
        text: ['At Von Karman we check arteries and veins for blockages, clots and weak vein valves, using a gentle ultrasound.', 'Your cardiologist reviews the pictures and explains them right away.'],
        extra: { q: 'Does it help with varicose veins?', a: 'Yes. It shows whether varicose veins are linked to chronic venous insufficiency, and helps plan treatment.' },
        alts: ['Close-up of an ultrasound probe on a patient's leg', 'Middle-aged man having a vascular ultrasound exam', 'Hand holding an ultrasound probe on the leg'],
      },
      'newport-superior': {
        meta: 'Arterial and venous ultrasound at our Superior Ave. office in Newport Beach, CA 92663.',
        lede: 'Our Superior Ave. office in Newport Beach uses ultrasound to find blockages and circulation problems, with no needles.',
        title: 'A gentle test for tired, swollen legs.',
        text: ['Painful or swollen legs can have many causes. Our Superior Ave. team uses ultrasound to see if blood flow is part of the problem.', 'It is painless and quick, and you get recommendations from your cardiologist.'],
        extra: { q: 'Can it check my arteries after a procedure?', a: 'Yes. Ultrasound is used to check blood vessels after procedures such as angioplasty and stenting.' },
        alts: ['Ultrasound probe being used to check blood flow', 'Tablet showing vascular ultrasound images', 'Senior man lying on a hospital bed for a vascular scan'],
      },
    },
  },

  // ───────────── Arrhythmia monitoring
  {
    slug: 'arrhythmia-monitoring', title: 'Arrhythmia Monitoring', topic: 'arrhythmia monitoring', category: 'Diagnostic Testing', evalLabel: 'Heart rhythm monitoring',
    h1: 'Heart Rhythm Monitoring', metaName: 'Arrhythmia Monitoring (Holter and Event Monitors)',
    metaDesc: 'Holter monitors, event monitors and mobile telemetry record your heart rhythm to find irregular heartbeats. Santa Ana and Newport Beach. Call or book online.',
    eyebrow: 'Diagnostic Testing',
    lede: 'A small monitor records your heart’s rhythm as you go about your day, to catch heartbeats that do not show up in the office.',
    alts: ['Patient holding a Holter heart monitor with ECG electrodes on the chest', 'Woman looking at her Holter monitor while at home', 'Close-up of a Holter monitor worn at the waist with ECG leads'],
    whatIs: {
      title: 'Catch the heartbeat that comes and goes.',
      text: [
        'Arrhythmia monitoring records the electrical activity of your heart. It helps diagnose irregular heartbeats and shows how well a treatment is working.',
        'An arrhythmia means the heart beats too fast, too slow or unevenly. The devices are small enough to wear at home.',
      ],
      sub: {
        title: 'Three kinds of monitor',
        text: [
          'A Holter monitor is a portable EKG that records all the time for 24 to 72 hours. You may keep a diary of symptoms and activities to compare with the results.',
          'An event monitor records only when you have symptoms. Mobile cardiac outpatient telemetry works like the others but sends each recording as a symptom happens.',
        ],
      },
    },
    candidates: {
      title: 'Who may need a monitor',
      text: 'If your symptoms come and go, a single office EKG may miss them. A monitor gives more chances to catch them.',
      conditionsTitle: 'What it can help find',
      conditions: ['Atrial fibrillation', 'Fast or slow heart rates', 'Skipped or extra beats', 'Causes of fainting', 'How well medicine is working'],
      symptomsTitle: 'Common reasons',
      symptoms: ['Palpitations', 'Fast or slow heartbeats', 'Fainting or near fainting', 'Dizziness', 'Unexplained tiredness'],
    },
    treatments: {
      title: 'Choosing a monitor',
      text: 'Your cardiologist picks the one that fits how often your symptoms happen.',
      cards: [
        { title: 'Holter monitor', note: 'Records continuously for 24 to 72 hours. Best when symptoms happen often.' },
        { title: 'Event monitor', note: 'Records when you have symptoms, such as a racing heart or fainting. It can also show how your body responds to a medicine.' },
        { title: 'Mobile telemetry', note: 'Sends each recording as a symptom happens, rather than storing it for later.' },
        { title: 'Sending your data', note: 'Some devices store a recording that you phone in. Others send data directly to your cardiologist.' },
      ],
    },
    path: {
      title: 'How monitoring works',
      text: 'Here is the usual path. The details depend on which monitor you wear.',
      steps: [
        { label: 'Step 1', title: 'Your visit', text: 'We talk about your symptoms and choose the right monitor.', icon: 'visit' },
        { label: 'Step 2', title: 'Wear the monitor', text: 'You take a small device home and go about your day. A diary of symptoms helps.', icon: 'ecg' },
        { label: 'Step 3', title: 'Return or send data', text: 'You return the device or send the recording as we show you.', icon: 'tests' },
        { label: 'Step 4', title: 'Your plan', text: 'Your cardiologist reviews it and explains what it means.', icon: 'plan' },
      ],
    },
    safety: {
      title: 'A monitor is not an alarm',
      text: 'Most monitors record for review later. Do not wait for results if you feel very unwell.',
      points: ['Call 911 for fainting, chest pain or severe breathlessness', 'Call us if you have arrhythmia symptoms or questions', 'Note the time of any symptoms in your diary'],
    },
    faqs: [
      { q: 'How long do I wear a monitor?', a: 'A Holter monitor records for 24 to 72 hours. Event monitors are worn for the period your cardiologist sets. Ask us when you book.' },
      { q: 'Can I wear it at home?', a: 'Yes. The devices are small enough to take home and use while you go about your day.' },
      { q: 'What is the difference between Holter and event monitors?', a: 'A Holter records all the time for a day or more. An event monitor records only when you have symptoms.' },
      { q: 'What happens to my data?', a: 'Some devices store a recording you phone in, and others send data directly to your cardiologist, who reviews it with you.' },
    ],
    related: [['Arrhythmia', 'arrhythmia'], ['Atrial Fibrillation', 'atrial-fibrillation'], ['Heart Palpitations', 'heart-palpitations'], ['Syncope', 'syncope'], ['Remote Patient Monitoring', 'remote-patient-monitoring']],
    offices: {
      'santa-ana': {
        meta: 'Arrhythmia monitoring at our Santa Ana office: Holter, event monitors and mobile telemetry to catch irregular heartbeats.',
        lede: 'Our Santa Ana office fits you with a heart monitor, so we can catch the irregular beat that is hard to find.',
        title: 'Find the beat that hides.',
        text: ['Irregular heartbeats often come and go. Our Santa Ana team fits you with a monitor that records while you live your normal day.', 'Your cardiologist then reviews it with you, along with your diary of symptoms.'],
        extra: { q: 'Can I get a monitor on the same day as my visit?', a: 'Often yes, depending on the device. Call 714-245-1444 and we will tell you what to expect.' },
        alts: ['Patient holding a Holter heart monitor with ECG electrodes on the chest', 'Woman wearing a Holter monitor with ECG patches at home', 'Woman checking her portable heart monitor in a bright living room'],
      },
      'newport-von-karman': {
        meta: 'Arrhythmia monitoring at our Von Karman Ave. office in Newport Beach, CA 92660: Holter and event monitors.',
        lede: 'Our Von Karman office in Newport Beach uses small heart monitors to find out why your heart races, skips or slows.',
        title: 'Know what your heart does all day.',
        text: ['A short EKG in the office only shows a moment. A monitor from our Von Karman office records for a day or longer.', 'It helps us see if your symptoms are linked to a rhythm problem.'],
        extra: { q: 'Can I exercise while wearing a Holter?', a: 'Ask your cardiologist. Often you are asked to do your normal activities, and to note them in your diary.' },
        alts: ['Woman on a sofa with a wearable heart rhythm monitor', 'Woman looking at her Holter monitor while at home', 'Woman resting at home wearing a heart rhythm monitor'],
      },
      'newport-superior': {
        meta: 'Arrhythmia monitoring at our Superior Ave. office in Newport Beach, CA 92663: Holter and event monitors.',
        lede: 'Our Superior Ave. office in Newport Beach offers Holter and event monitors, so symptoms that come and go can be caught.',
        title: 'Catch symptoms that come and go.',
        text: ['Some heart rhythm problems appear only now and then. Our Superior Ave. team chooses a monitor that fits how often yours happen.', 'We explain how to wear it, and what to write in your diary.'],
        extra: { q: 'What if my symptoms only happen once a month?', a: 'An event monitor, which records when you press a button during symptoms, may suit that better than a Holter. Your cardiologist will advise.' },
        alts: ['Patient with ECG electrodes on the chest during a treadmill test', 'Woman stretching at home while wearing a Holter monitor', 'Close-up of a Holter monitor worn at the waist with ECG leads'],
      },
    },
  },
];
