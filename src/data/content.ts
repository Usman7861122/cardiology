import { photos } from './images';

// Six flip boxes. Items come from the live website; "Vascular Care" and "Rhythm & Devices" group existing items together.
export const serviceCards = [
  { id: 'procedures', title: 'Procedures', image: photos.procedure, href: '/services#procedures', items: ['TAVR', 'Cardiac Catheterization', 'Pacemakers', 'Peripheral Artery Intervention'] },
  { id: 'diagnostics', title: 'Diagnostic Testing', image: photos.echo, href: '/services#diagnostics', items: ['Echocardiogram', 'Stress Testing', 'Labs and Tests', 'Arterial / Venous Ultrasound'] },
  { id: 'conditions', title: 'Conditions', image: photos.doctorDesk, href: '/services#conditions', items: ['Atrial Fibrillation', 'Arrhythmia', 'Heart Attack', 'Coronary Artery Disease', 'Congestive Heart Failure', 'Heart Murmur'] },
  { id: 'symptoms', title: 'Symptoms', image: photos.listening, href: '/services#symptoms', items: ['Chest Pain', 'Shortness of Breath', 'High Blood Pressure', 'Heart Palpitations', 'Leg Pain', 'Syncope'] },
  { id: 'vascular', title: 'Vascular Care', image: photos.doctorTablet, href: '/services#vascular', items: ['Varicose Veins', 'Venous Ablations', 'Peripheral Artery Intervention', 'Arterial / Venous Ultrasound'] },
  { id: 'rhythm', title: 'Rhythm & Devices', image: photos.doctorPatient, href: '/services#rhythm', items: ['Pacer Clinic', 'Pacemakers', 'Remote Patient Monitoring', 'Arrhythmia Monitoring'] },
];

export const blogPosts = [
  { slug: 'heart-healthy-eating-habits', tag: 'Heart Health', title: '7 Heart-Healthy Eating Habits to Build Before the Holiday Season', excerpt: 'Simple habits that make holiday eating easier on your heart.', image: photos.hallway },
  { slug: 'daily-stress-and-your-heart', tag: 'Wellness', title: 'Could Your Daily Stress Be Harming Your Heart?', excerpt: 'What cardiologists say about chronic stress and heart health.', image: photos.handshake },
  { slug: 'advanced-cardiac-imaging', tag: 'Diagnostics', title: 'Advanced Cardiac Imaging: Finding Heart Conditions Earlier', excerpt: 'How modern imaging helps detect heart problems sooner.', image: photos.doctorTablet },
];

export const galleryItems = [
  { src: photos.exteriorSign, alt: 'Cardiology Specialists building and sign in Santa Ana', large: true },
  { src: photos.waiting, alt: 'Calm patient waiting room' },
  { src: photos.hallway, alt: 'Clinic hallway' },
  { src: photos.doctorWalking, alt: 'Physician walking the clinic corridor' },
  { src: photos.exam, alt: 'Private examination room' },
  { src: photos.doctorPatient, alt: 'Physician speaking with a patient', large: true },
  { src: photos.frontDesk, alt: 'Front desk with heart artwork' },
  { src: photos.consult, alt: 'Physician speaking with a patient by a window' },
  { src: photos.staff, alt: 'Team member at work' },
  { src: photos.echo, alt: 'Echocardiogram in progress' },
];
