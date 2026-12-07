import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

type IconName = 'visit' | 'ecg' | 'echo' | 'tests' | 'plan';
interface Step { label: string; title: string; text: string; icon: IconName }

// Simple line icons (24 x 24).
const ICONS: Record<IconName, string[]> = {
  visit: ['M6 3v5a4 4 0 0 0 8 0V3', 'M10 12v3a4 4 0 0 0 8 0v-1', 'M18 10.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5z'],
  ecg: ['M3 12h4l2-6 4 12 2-6h6'],
  echo: ['M12 20s-7-4.4-9-9.2C1.6 7.6 3.5 4.5 6.5 4.5c1.9 0 3.3 1 5.5 3 2.2-2 3.6-3 5.5-3 3 0 4.9 3.1 3.5 6.3C19 15.6 12 20 12 20z', 'M7 11.5h2l1-2 2 4 1-2h4'],
  tests: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', 'M21 21l-5-5', 'M7.5 11h1.8l1-2 1.8 4 1-2h1.4'],
  plan: ['M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z', 'M8 6H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2', 'M9 14l2 2 4-4'],
};

// Every step uses the same heartbeat (ECG) icon, as the client asked.
// A vertical line that fills as you scroll. Each step shows its icon with a soft number behind it.
export default function ScrollTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] });
  const fill = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <ol ref={ref} className="relative space-y-12 pl-24">
      <span aria-hidden="true" className="absolute bottom-4 left-[31px] top-4 w-px bg-wine-900/20" />
      <motion.span aria-hidden="true" style={{ height: reduce ? '100%' : fill }} className="absolute left-[31px] top-4 w-px bg-crimson" />
      {steps.map((s, i) => (
        <motion.li
          key={s.title}
          initial={reduce ? false : { opacity: 0.35, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ margin: '0px 0px -30% 0px', once: false }}
          transition={{ duration: 0.5 }}
          className="group relative"
        >
          {/* Icon with the step number blended behind it */}
          <span className="absolute -left-24 top-0 flex h-16 w-16 items-center justify-center rounded-2xl" style={{ background: '#f2efea' }} aria-hidden="true">
            <span className="absolute -bottom-3 -right-4 select-none font-serif text-[4.5rem] leading-none text-crimson/[0.14] transition-all duration-500 group-hover:text-crimson/30">{String(i + 1).padStart(2, '0')}</span>
            <svg className="relative h-8 w-8 text-crimson transition-transform duration-500 group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              {ICONS.ecg.map((d) => <path key={d} d={d} />)}
            </svg>
          </span>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-crimson">{s.label}</p>
          <h3 className="mt-1.5 font-serif text-2xl text-wine-900 transition-colors duration-300 group-hover:text-crimson">{s.title}</h3>
          <p className="mt-2 max-w-md text-muted">{s.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
