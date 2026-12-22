// Provider profile content, written in our own words from each doctor's page on the live website.
// Ask each physician to approve their text before launch. Dr. Grewal's live page has no biography text: fill his in when the client sends it.
// RPVI and CBNC are not explained on the live site: the meanings below are standard and should be confirmed.
// Licence and certificate numbers on the live site are left out on purpose.
export interface Profile {
  tags: string[];                                   // filter groups on the index page
  intro: string[];                                  // bio paragraphs
  quote?: string;                                   // short personal statement (paraphrased)
  accepting?: boolean;                              // only when the live site says so
  focus: string[];
  education: { label: string; text: string }[];
  highlights?: string[];                            // selected career positions
  certifications: string[];
  memberships: string[];
  hospitals: string[];
  services: [string, string][];                     // [label, service slug]
}

export const profiles: Record<string, Profile> = {
  'bahram-eslami': {
    tags: ['Non-invasive & imaging', 'General cardiology'],
    intro: [
      'Dr. Bahram Eslami is a cardiologist who specializes in non-invasive cardiology and imaging, and a full partner at Cardiology Specialists of Orange County. He also serves as Director of Cardiovascular Services at Hoag Hospital Irvine.',
      'He trained in Iran and in the United States, and has led cardiology departments and cardiac catheterization labs at several hospitals and medical schools over his career.',
    ],
    quote: 'He describes his care as based on evidence and sound science, delivered with compassion.',
    focus: ['General cardiology', 'Cardiac catheterization', 'Transesophageal echocardiography', 'Preventing heart disease', 'Cholesterol (lipid) disorders', 'High blood pressure', 'Coronary artery disease and coronary intervention', 'Valve disease', 'Adult congenital heart disease', 'Heart rhythm problems'],
    education: [
      { label: 'Medical school', text: 'Isfahan University School of Medicine, Iran' },
      { label: 'Internship', text: 'Greater Baltimore Medical Center, Maryland' },
      { label: 'Residency', text: 'Medical College of Georgia, Augusta' },
      { label: 'Cardiology fellowship', text: 'University of Alabama at Birmingham' },
    ],
    highlights: ['Instructor in Medicine, University of Alabama at Birmingham', 'Associate Professor of Medicine, Chief of Cardiology and Director of the Cardiac Catheterization Laboratory, Meharry Medical College, Nashville', 'Chairman, Department of Cardiology, Western Medical Center, Santa Ana', 'Director, Cardiovascular Services, Hoag Hospital, Irvine', 'Co-author of Cardiology Review, and author of articles in peer-reviewed journals'],
    certifications: ['American Board of Internal Medicine', 'American Board of Cardiovascular Disease', 'American Board of Cardiovascular Computed Tomography'],
    memberships: ['Fellow, American College of Cardiology (FACC)', 'Fellow, American College of Physicians (FACP)'],
    hospitals: ['Hoag Hospital Irvine (Director, Cardiovascular Services)'],
    services: [['Coronary Artery Disease', 'coronary-artery-disease'], ['High Blood Pressure', 'high-blood-pressure'], ['Cardiac Catheterization', 'cardiac-catheterization'], ['Echocardiogram', 'echocardiogram'], ['Arrhythmia', 'arrhythmia'], ['Heart Murmur', 'heart-murmur']],
  },

  'mahmoud-eslami-farsani': {
    tags: ['Interventional'],
    intro: [
      'Dr. Mahmoud Eslami-Farsani is a board-certified cardiologist and interventional cardiologist with Cardiology Specialists of Orange County.',
      'His work centers on opening blocked arteries and treating valve problems with catheter-based procedures. He is welcoming new patients.',
    ],
    accepting: true,
    focus: ['Coronary intervention, including angioplasty and stent placement', 'Valvuloplasty and valve disease', 'Peripheral vascular intervention'],
    education: [
      { label: 'Medical school', text: 'Hahnemann University, Philadelphia' },
      { label: 'Internship and residency', text: 'University of California, Irvine Medical Center' },
      { label: 'Fellowships', text: 'Cardiology and interventional cardiology, University of Southern California, Los Angeles' },
    ],
    certifications: ['Cardiovascular disease', 'Interventional cardiology', 'Internal medicine'],
    memberships: ['American College of Cardiology (ACC)', 'American Medical Association (AMA)', 'American College of Physicians (ACP)'],
    hospitals: [],
    services: [['Cardiac Catheterization', 'cardiac-catheterization'], ['Peripheral Artery Intervention', 'peripheral-artery-intervention'], ['Coronary Artery Disease', 'coronary-artery-disease'], ['Heart Murmur', 'heart-murmur'], ['TAVR', 'tavr']],
  },

  'ethan-yalvac': {
    tags: ['Interventional'],
    intro: [
      'Dr. Ethan Yalvac is a board-certified cardiologist and interventional cardiologist. He is proud to provide comprehensive care to the patients of Cardiology Specialists of Orange County.',
      'He trained in internal medicine and general cardiology at Tulane, and completed an interventional cardiology fellowship at the University of California, San Diego.',
    ],
    focus: ['Interventional cardiology', 'Echocardiography (Level II trained)', 'Vascular ultrasound', 'Nuclear cardiology'],
    education: [
      { label: 'College', text: 'Bachelor of Arts in economics and math, cum laude' },
      { label: 'Medical school', text: 'University of Texas Medical Branch School of Medicine, Galveston' },
      { label: 'Internship and residency', text: 'Internal medicine, Tulane University, New Orleans' },
      { label: 'General cardiology fellowship', text: 'Tulane University Heart and Vascular Institute' },
      { label: 'Interventional fellowship', text: 'University of California, San Diego' },
    ],
    certifications: ['Board-certified cardiologist and interventional cardiologist', 'Level II training in echocardiography', 'RPVI: Registered Physician in Vascular Interpretation', 'CBNC: Certification Board of Nuclear Cardiology'],
    memberships: ['Fellow, American College of Cardiology (FACC)', 'Fellow, Society for Cardiovascular Angiography and Interventions (FSCAI)', 'Member, Society for Vascular Ultrasound'],
    hospitals: ['Hoag Hospital and Hoag Vascular Institute, Newport Beach', 'Hoag Hospital and Orthopedic Institute, Irvine', 'St. Joseph Hospital, Orange', 'Orange County Medical Center, Santa Ana'],
    services: [['Cardiac Catheterization', 'cardiac-catheterization'], ['Peripheral Artery Intervention', 'peripheral-artery-intervention'], ['Echocardiogram', 'echocardiogram'], ['Arterial / Venous Ultrasound', 'arterial-venous-ultrasound'], ['Stress Testing', 'stress-testing']],
  },

  'ali-ashtiani': {
    tags: ['Interventional', 'Structural heart'],
    intro: [
      'Dr. Ali Ashtiani is a fellowship-trained interventional cardiologist who is board-eligible. He is currently accepting new patients.',
      'He completed all of his training at the University of California, Irvine Medical Center, from medical school through an advanced interventional fellowship. He says he treats each patient with patience and compassion, as he would his own family.',
    ],
    accepting: true,
    focus: ['Coronary intervention, including angioplasty and stent placement', 'Pacemaker implantation', 'Valve and structural heart disease'],
    education: [
      { label: 'Medical school', text: 'University of California, Irvine' },
      { label: 'Internship and residency', text: 'Internal medicine, UC Irvine Medical Center' },
      { label: 'Cardiology fellowship', text: 'UC Irvine Medical Center' },
      { label: 'Interventional fellowship', text: 'Advanced fellowship in interventional cardiology, UC Irvine Medical Center' },
    ],
    certifications: ['Board-eligible interventional cardiologist'],
    memberships: [],
    hospitals: ['Hoag Hospital Heart and Vascular Institute, Newport Beach', 'Hoag Hospital Irvine and Hoag Orthopedic Institute', 'St. Joseph Hospital, Orange', 'Orange County Global Medical Center, Santa Ana'],
    services: [['Pacemakers', 'pacemakers'], ['Cardiac Catheterization', 'cardiac-catheterization'], ['Coronary Artery Disease', 'coronary-artery-disease'], ['Heart Murmur', 'heart-murmur'], ['TAVR', 'tavr']],
  },

  'avinash-sharma': {
    tags: ['Interventional', 'Structural heart'],
    intro: [
      'Dr. Avinash Sharma is an interventional cardiologist who is accepting new patients. He grew up in Orange County and is proud to care for patients in his home community.',
      'He treats blocked arteries and also performs catheter-based structural heart procedures, such as valve replacement and repair, that avoid open-heart surgery.',
    ],
    accepting: true,
    focus: ['Coronary interventions, including angioplasty and stenting', 'Endovascular procedures', 'TAVR (transcatheter aortic valve replacement)', 'TEER (transcatheter edge-to-edge repair, also called MitraClip)', 'LAAO (left atrial appendage occlusion, also called Watchman)'],
    education: [
      { label: 'College', text: 'University of California, Irvine' },
      { label: 'Public health', text: 'Master of Public Health (MPH)' },
      { label: 'Medical school', text: 'St. George’s University, magna cum laude' },
      { label: 'First training', text: 'Georgetown University and Washington Hospital Center, Washington, D.C. area' },
      { label: 'General cardiology fellowship', text: 'UCSF Fresno, where he was chief fellow' },
      { label: 'Interventional and structural fellowship', text: 'Harbor-UCLA Medical Center and Good Samaritan Hospital, Los Angeles' },
    ],
    certifications: ['Cardiovascular medicine', 'Adult echocardiography', 'Nuclear cardiology', 'Cardiovascular computed tomography (cardiac CT)'],
    memberships: [],
    hospitals: ['Hoag Hospital Heart and Vascular Institute, Newport Beach', 'Hoag Irvine and Hoag Orthopedic Institute', 'St. Joseph Hospital', 'Orange County Global Medical Center'],
    services: [['TAVR', 'tavr'], ['Cardiac Catheterization', 'cardiac-catheterization'], ['Peripheral Artery Intervention', 'peripheral-artery-intervention'], ['Coronary Artery Disease', 'coronary-artery-disease'], ['Heart Murmur', 'heart-murmur']],
  },

  'ryan-burris': {
    tags: ['Electrophysiology'],
    intro: [
      'Dr. Ryan Burris is a cardiac electrophysiologist and cardiologist. That means he specializes in the heart’s electrical system and in rhythm problems. He is currently accepting new patients.',
      'He completed an advanced fellowship in clinical cardiac electrophysiology at the University of Chicago, with a focus on complex ablations and device implantation.',
    ],
    accepting: true,
    focus: ['Catheter ablation for SVT, atrial fibrillation, atrial flutter and VT', 'Implantable defibrillators, including subcutaneous systems', 'Permanent pacemakers, including leadless devices', 'CRT (cardiac resynchronization therapy) devices'],
    education: [
      { label: 'College and graduate school', text: 'University of California, San Diego' },
      { label: 'Medical school', text: 'University of California, Irvine' },
      { label: 'Residency', text: 'Internal medicine, UC Irvine' },
      { label: 'Cardiology fellowship', text: 'UC Irvine' },
      { label: 'Electrophysiology fellowship', text: 'Advanced fellowship in clinical cardiac electrophysiology, University of Chicago' },
    ],
    certifications: ['Cardiac electrophysiology', 'Cardiology', 'Internal medicine', 'Adult comprehensive echocardiography'],
    memberships: [],
    hospitals: ['Hoag Hospital Heart and Vascular Institute, Newport Beach', 'Hoag Hospital Irvine', 'Hoag Orthopedic Institute', 'St. Joseph Hospital, Orange', 'Orange County Global Medical Center, Santa Ana'],
    services: [['Atrial Fibrillation', 'atrial-fibrillation'], ['Arrhythmia', 'arrhythmia'], ['Pacemakers', 'pacemakers'], ['Pacer Clinic', 'pacer-clinic'], ['Arrhythmia Monitoring', 'arrhythmia-monitoring'], ['Heart Palpitations', 'heart-palpitations']],
  },

  'dennis-grewal': {
    tags: ['Non-invasive & imaging'],
    intro: ['Dr. Dennis Grewal, DO, is a non-invasive cardiology and imaging specialist at Cardiology Specialists of Orange County.'],
    focus: ['Non-invasive cardiology', 'Cardiac imaging'],
    education: [],
    certifications: [],
    memberships: [],
    hospitals: [],
    services: [['Chest Pain', 'chest-pain'], ['High Blood Pressure', 'high-blood-pressure'], ['Shortness of Breath', 'shortness-of-breath'], ['Congestive Heart Failure', 'congestive-heart-failure']],
  },
};
