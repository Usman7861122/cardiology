import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface Loc { id: string; label: string; short: string; address1: string; address2: string; phone: string; phoneHref: string; hours: string }

export default function Locations({ locations }: { locations: Loc[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const loc = locations[active];
  const full = `${loc.address1}, ${loc.address2}`;
  const q = encodeURIComponent(`Cardiology Specialists, ${full}`);

  return (
    <div>
      {/* Toggle */}
      <div role="tablist" aria-label="Office locations" className="flex flex-wrap gap-1 overflow-hidden rounded-2xl border border-wine-900/30 p-1">
        {locations.map((l, i) => (
          <button
            key={l.id}
            role="tab"
            id={`tab-${l.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${l.id}`}
            onClick={() => setActive(i)}
            className={`relative min-h-[56px] flex-1 rounded-xl px-5 py-3 text-left text-xs font-bold uppercase tracking-[0.18em] transition-colors sm:text-center ${active === i ? 'text-white' : 'text-wine-900 hover:text-crimson'}`}
          >
            {active === i && <motion.span layoutId="loc-pill" className="absolute inset-0 rounded-xl bg-wine-900" transition={{ type: 'spring', stiffness: 380, damping: 36 }} />}
            <span className="relative">{l.label}<span className="block text-[0.65rem] font-semibold tracking-[0.16em] opacity-75">{l.short !== l.label ? l.short : 'Main office'}</span></span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={loc.id}
          role="tabpanel"
          id={`panel-${loc.id}`}
          aria-labelledby={`tab-${loc.id}`}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-8 grid gap-8 lg:grid-cols-5"
        >
          <div className="flex flex-col justify-between rounded-xl border border-wine-900/20 bg-white/60 p-8 backdrop-blur-sm lg:col-span-2 md:p-10">
            <div>
              <p className="eyebrow">{loc.label}{loc.short !== loc.label ? ` · ${loc.short}` : ''}</p>
              <address className="mt-6 font-serif text-2xl not-italic leading-snug text-wine-900">{loc.address1}<br />{loc.address2}</address>
              <dl className="mt-8 space-y-5 text-wine-900">
                <div><dt className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Phone</dt><dd className="mt-1"><a href={`tel:${loc.phoneHref}`} className="inline-flex min-h-[44px] items-center text-xl font-semibold hover:text-crimson">{loc.phone}</a></dd></div>
                <div><dt className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Hours</dt><dd className="mt-1">{loc.hours}</dd></div>
              </dl>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm">Get Directions <span className="arrow" aria-hidden="true">→</span></a>
              <a href={`tel:${loc.phoneHref}`} className="btn btn-dark btn-sm">Call Office</a>
            </div>
          </div>

          <div className="relative min-h-[360px] overflow-hidden rounded-xl border border-wine-900/20 bg-cream lg:col-span-3">
            <iframe
              title={`Map of ${loc.label} ${loc.short} office`}
              src={`https://www.google.com/maps?q=${q}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
