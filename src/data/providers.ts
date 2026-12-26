import { headshots } from './images';

export interface Provider {
  slug: string;
  first: string;
  last: string;
  credentials: string;
  title: string;
  photo: string | null; // null = photo still needed
}

// Same order as the live website. Every provider has equal size and weight.
export const providers: Provider[] = [
  { slug: 'bahram-eslami', first: 'Bahram', last: 'Eslami', credentials: 'MD, FACP, FACC', title: 'Non-Invasive Cardiology & Imaging Specialist', photo: '/images/bahram-eslami.jpg' }, // TODO: only 200 px wide, swap in a larger photo
  { slug: 'mahmoud-eslami-farsani', first: 'Mahmoud', last: 'Eslami-Farsani', credentials: 'MD, FACC, FSCAI', title: 'Cardiologist & Interventional Cardiologist', photo: headshots.eslamiFarsani },
  { slug: 'ethan-yalvac', first: 'Ethan', last: 'Yalvac', credentials: 'MD, FACC, FSCAI, RPVI, CBNC', title: 'Cardiologist & Interventional Cardiologist', photo: headshots.yalvac },
  { slug: 'ali-ashtiani', first: 'Ali', last: 'Ashtiani', credentials: 'MD', title: 'Cardiologist & Interventional Cardiologist', photo: '/images/ali-ashtiani.jpg' },
  { slug: 'avinash-sharma', first: 'Avinash', last: 'Sharma', credentials: 'MD, MPH', title: 'Cardiologist & Interventional Cardiologist', photo: headshots.sharma },
  { slug: 'ryan-burris', first: 'Ryan', last: 'Burris', credentials: 'MD', title: 'Cardiac Electrophysiologist & Cardiologist', photo: headshots.burris },
  { slug: 'dennis-grewal', first: 'Dennis', last: 'Grewal', credentials: 'DO', title: 'Non-Invasive Cardiology & Imaging Specialist', photo: headshots.grewal },
];

// Physician assistants. No profile pages yet: photos and bios still needed from the practice.
export interface AdvancedPractice { first: string; last: string; credentials: string; title: string; photo: string | null; }
export const advancedPractice: AdvancedPractice[] = [
  { first: 'Tiffany', last: 'Nguyen', credentials: 'PA-C', title: 'Physician Assistant', photo: null },
  { first: 'Elaine', last: 'Peterson', credentials: 'PA-C', title: 'Physician Assistant', photo: null },
];
