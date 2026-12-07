import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';

type Pillar = { value?: number; decimals?: number; label: string; title: string; text: string };

const pillars: Pillar[] = [
  { value: 7, label: 'Physicians', title: 'One team, equal standing', text: 'Every cardiologist on our team is held to the same standard. You are cared for by a practice, not a single name.' },
  { value: 3, label: 'Orange County offices', title: 'Care close to home', text: 'Santa Ana and two Newport Beach offices, so expert heart care is never far away.' },
  { value: 12, label: 'Procedures & tests', title: 'Answers and treatment, together', text: 'From echocardiograms to TAVR, diagnosis and treatment live under one roof.' },
  { value: 4.88, decimals: 2, label: 'Patient rating', title: 'Trusted by patients', text: 'Rated 4.88 out of 5 across 1,662 patient reviews.' },
];

// One ECG "beat" (P wave, QRS, T wave) centred on each quarter of the line.
const beat = (cx: number) => `H${cx - 60} q10 -22 20 0 H${cx - 24} l8 12 l12 -92 l12 112 l8 -32 H${cx + 30} q14 -26 28 0`;
const PATH = `M0 110 ${[150, 450, 750, 1050].map(beat).join(' ')} H1200`;

function Counter({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);

  useEffect(() => {
    if (reduce) { setV(to); return; }
    if (!inView) return;
    const c = animate(0, to, { duration: 1.9, ease: 'easeOut', onUpdate: setV });
    return () => c.stop();
  }, [inView, reduce, to]);

  return <span ref={ref}>{v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>;
}

export default function WhyUsLine() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const draw = useTransform(scrollYProgress, [0, 0.92], [0, 1]);

  return (
    <div ref={ref} className="relative">
      {/* The heartbeat line draws itself as you scroll (desktop) */}
      <svg className="hidden h-[150px] w-full md:block lg:h-[190px]" viewBox="0 0 1200 190" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="ecg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="0.5" stopColor="#ffffff" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
        </defs>
        <path d={PATH} stroke="rgba(255,255,255,0.16)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <motion.path d={PATH} stroke="url(#ecg)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{ pathLength: reduce ? 1 : draw }} />
      </svg>

      <ol className="mt-2 grid gap-12 md:grid-cols-4 md:gap-0">
        {pillars.map((p, i) => (
          <motion.li
            key={p.label}
            initial={reduce ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: i * 0.14, ease: [0.2, 0.7, 0.2, 1] }}
            className="border-l border-rose-soft/40 pl-6 md:border-l-0 md:px-8 md:text-center"
          >
            <p className="font-serif text-6xl leading-none text-rose-soft lg:text-7xl">
              <Counter to={p.value ?? 0} decimals={p.decimals} />
            </p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.24em] text-white/70">{p.label}</p>
            <h3 className="mt-6 text-2xl text-white">{p.title}</h3>
            <p className="mt-3 text-white/75">{p.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
