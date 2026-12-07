import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Three versions of the hero message. The italic line uses the second (bright crimson) colour.
const versions = [
  { lead: 'Exceptional heart care,', accent: 'close to home.', sub: 'Board certified cardiologists in Santa Ana and Newport Beach.' },
  { lead: 'Your heart deserves', accent: 'expert hands.', sub: 'Advanced testing and treatment from our team of seven physicians.' },
  { lead: 'Caring for every heart,', accent: 'every step of the way.', sub: 'From your first visit to long-term health, in three convenient offices.' },
];


export default function HeroText() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setActive((a) => (a + 1) % versions.length), 6500);
    return () => clearInterval(t);
  }, [reduce]);
  const show = (on: boolean) => ({ animate: { opacity: on ? 1 : 0, y: on ? 0 : 14 }, transition: { duration: reduce ? 0 : 0.7, ease: [0.2, 0.7, 0.2, 1] as const } });
  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.95, delay, ease: [0.2, 0.7, 0.2, 1] as const } };

  return (
    <div className="[text-shadow:0_2px_22px_rgba(0,0,0,0.55)]">
      <motion.p {...rise(0.25)} className="eyebrow eyebrow-light">Cardiology Specialists of Orange County</motion.p>
      {/* All versions share one grid cell, so the block never changes height while they swap */}
      <motion.h1 {...rise(0.4)} className="mt-5 grid text-balance text-[2.5rem] leading-[1.05] text-white sm:text-5xl lg:text-[3.6rem]">
        {versions.map((v, i) => (
          <motion.span key={v.lead} {...show(i === active)} aria-hidden={i !== active} className="col-start-1 row-start-1 block">
            <span className="block">{v.lead}</span>
            <em className="block font-normal italic tracking-[-0.005em] text-crimson-bright [word-spacing:-0.06em]">{v.accent}</em>
          </motion.span>
        ))}
      </motion.h1>
      <motion.div {...rise(0.55)} className="mt-5 grid max-w-md text-base text-white/90 sm:text-lg">
        {versions.map((v, i) => (
          <motion.p key={v.lead} {...show(i === active)} aria-hidden={i !== active} className="col-start-1 row-start-1">{v.sub}</motion.p>
        ))}
      </motion.div>
      <motion.div {...rise(0.7)} className="mt-8 flex flex-wrap gap-4">
        <a href="/contact" className="btn btn-appt">
          <svg className="heart h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3 5 6.2 5c2 0 3.4 1 5.8 3.3C14.4 6 15.8 5 17.8 5 21 5 23.1 8.3 21.6 11.8 19.5 16.4 12 21 12 21z" />
          </svg>
          <span>Request Appointment</span>
        </a>
        <a href="/#providers" className="btn btn-light backdrop-blur-sm">Meet Our Providers</a>
      </motion.div>
      <div className="mt-6 flex gap-2" role="group" aria-label="Choose headline">
        {versions.map((v, i) => (
          <button key={v.lead} type="button" aria-label={`Show headline ${i + 1}`} aria-current={i === active} onClick={() => setActive(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-crimson-bright' : 'w-3 bg-white/60 hover:bg-white'}`} />
        ))}
      </div>
    </div>
  );
}
