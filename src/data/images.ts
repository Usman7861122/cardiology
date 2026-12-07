// Photos are linked straight from the Pixieset gallery for this draft.
// Later: download the originals into /public/images and change PX below (one place).
const PX = 'https://images.pixieset.com/437111911/';
const px = (hash: string) => `${PX}${hash}-xlarge.jpg`;

export const headshots = {
  ashtiani: px('d3cd3f8cdc53ff424bd097759bd65516'),
  grewal: px('c14df9977cdda50e2b4504c51e99c751'),
  eslamiFarsani: px('32e2a80ae69bac031cdfa54d9e391aea'),
  yalvac: px('da4dc3d4e4bf8f0941e8bbb7c41b7c7d'),
  burris: px('bcf9a10abb6db9d9ce624ae9fa4dee3d'),
  sharma: px('c2d0ef279781035fa6674685e9fdbd1c'),
};

export const photos = {
  // location shots
  exteriorSign: px('e78056c026a97dc5cdfec4fc4c1f5ec4'),
  exteriorWide: px('ba6bf34391f6e132abec5aca7a1d2b37'),
  waiting: px('288bf76a09ff92fc289d8294da5aa0ec'),
  hallway: px('f01d1864bf37f916aa948bb640483689'),
  exam: px('e9dc025570765993ff572d0beeb43e7f'),
  frontDesk: px('0e9a5b89b4ff73849ed7d6c9fb5fbaa4'),
  // day 2
  doctorDesk: px('e23d2e46a9a4cb2ef5d7ef960c40ae3e'),
  doctorWalking: px('f9d91a9bcd4be9b271b383b24eb571df'),
  doctorTablet: px('4947edae2c523aaa3101525a17eb1427'),
  staff: px('0965d8b84cd5c70fc7c97ebd2fb494ad'),
  // client / action shots
  consult: px('57c66d1764ceb73600476cb9b49bdcfd'),
  listening: px('8d7ddf6767f783222ad403e1b05039ab'),
  officeHall: px('ac9630504ff6ad219d4839225241c90f'), // tall photo (2:3): hallway, heart artwork, front desk
  handshake: px('3ce1a23826a93f27c2c421d08627f4a2'),
  echo: px('df5f540811673928859d4ef33e5aa15f'),
  procedure: px('dafca1549cd17a2baf14fde9188a8339'),
  doctorPatient: px('1e471019f74d60bf6384d92fbf064357'),
};
