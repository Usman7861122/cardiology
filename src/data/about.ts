// About Practice pages. Text is based on the live website (cardiologyspecialistsoc.com/contents/about/*) and
// extended in our own words where the live page is short. Please have the practice review it.
export interface AboutPageInfo { slug: string; label: string; blurb: string; image: string }
export const aboutPages: AboutPageInfo[] = [
  { slug: 'in-the-news', label: 'In The News', blurb: 'Press, studies and interviews that feature our physicians.', image: '/images/about/news-1.jpg' },
  { slug: 'our-mission', label: 'Our Mission', blurb: 'Effective, high quality heart and vascular care, delivered with compassion.', image: '/images/about/mission-photo.jpg' },
  { slug: 'our-values', label: 'Our Values', blurb: 'The principles that guide every patient visit and every decision.', image: '/images/about/values-photo.jpg' },
  { slug: 'accreditation', label: 'Accreditation', blurb: 'Our Santa Ana Non-Invasive Laboratory holds three national accreditations.', image: '/images/about/certificate.jpg' },
  { slug: 'affiliations', label: 'Affiliations', blurb: 'Our physicians care for patients at three respected Orange County hospitals.', image: '/images/about/news-3.jpg' },
];

export const values: { title: string; text: string }[] = [
  { title: 'Excellent customer service', text: 'Every patient is welcomed, listened to and treated with respect from the first phone call to the last follow-up.' },
  { title: 'Ethics and honesty', text: 'We hold ourselves to high standards of ethics and honesty, and we explain your options in plain words.' },
  { title: 'High quality medical care', text: 'We use proven, modern methods and the latest technology to give every patient safe, effective care.' },
  { title: 'Ongoing medical education', text: 'Our physicians keep learning, so the care you receive today reflects the latest advances in cardiology.' },
  { title: 'Growth for our staff', text: 'We invest in the personal and professional growth of our team, because a supported team cares better for patients.' },
  { title: 'Teamwork and a positive workplace', text: 'Collaboration, transparency and creativity help our doctors, nurses and staff work as one team around you.' },
  { title: 'Patient education', text: 'An informed patient makes better choices. We share clear information so you understand your heart health.' },
];

export const accreditations: { abbr: string; name: string; text: string }[] = [
  { abbr: 'ICAVL', name: 'Intersocietal Commission for the Accreditation of Vascular Laboratories', text: 'Recognizes high standards in vascular testing, such as ultrasound studies of the arteries and veins.' },
  { abbr: 'ICAEL', name: 'Intersocietal Commission for the Accreditation of Echocardiography Laboratories', text: 'Recognizes high standards in echocardiography, the ultrasound pictures of the heart’s structure and function.' },
  { abbr: 'ICANL', name: 'Intersocietal Commission for the Accreditation of Nuclear Laboratories', text: 'Recognizes high standards in nuclear cardiology imaging, which shows how blood flows to the heart muscle.' },
];

export const hospitals: { name: string; place: string; text: string }[] = [
  { name: 'Hoag Hospital', place: 'Newport Beach', text: 'Our physicians care for patients at Hoag’s Newport Beach campus, close to our two Newport Beach offices.' },
  { name: 'Hoag Hospital', place: 'Irvine', text: 'Our physicians also see patients at Hoag Hospital Irvine, giving more families in the area convenient access to hospital care.' },
  { name: 'St. Joseph Hospital', place: 'Orange', text: 'St. Joseph Hospital of Orange is another place where our team provides hospital-based cardiac care.' },
];

export const news: { title: string; date: string; dateISO: string; kind: string; summary: string; cta: string; href: string; image: string }[] = [
  { title: 'Success Story: Tim Deits and the Impella CP® and Impella RP® heart pumps', date: 'May 11, 2017', dateISO: '2017-05-11', kind: 'Patient story', summary: 'Dr. Mahmoud Eslami played a key role in a lifesaving heart procedure for a teenager in Orange County. This article tells the story.', cta: 'Read the article (PDF)', href: 'https://sa1s3.patientpop.com/assets/docs/238683.pdf', image: '/images/about/news-1.jpg' },
  { title: 'Study featured by the American Heart Association', date: 'April 3, 2017', dateISO: '2017-04-03', kind: 'Research', summary: 'Dr. Meltzer’s study found that patients who trust the medical profession are more likely to take their blood pressure medicine. It was presented on April 4, 2017 at the AHA’s QCOR Scientific Sessions, and the AHA then shared it with the media. We thank the 200+ patients who took part. The coverage reached an estimated 146 million people.', cta: 'Read the study (PDF)', href: 'https://sa1s3.patientpop.com/assets/docs/238685.pdf', image: '/images/about/news-2.jpg' },
  { title: 'Interview with KCAL 9 News', date: 'December 13, 2016', dateISO: '2016-12-13', kind: 'TV interview', summary: 'KCAL 9 News interviewed Dr. Mahmoud Eslami about his part in the same teenager’s lifesaving procedure.', cta: 'Watch the video', href: 'http://app.criticalmention.com/app/#clip/view/27174500?token=c6f87c9b-21fd-4dfb-9a61-8e2a1dcf2d18', image: '/images/about/news-3.jpg' },
];
