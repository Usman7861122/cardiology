import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Pillar { id: string; title: string; blurb: string; image: string; href: string; items: string[] }

export default function ServicePillars({ pillars }: { pillars: Pillar[] }) {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className="absolute inset-0 flex w-full flex-col gap-3 p-3 md:flex-row md:gap-4 md:p-4" onMouseLeave={() => setActive(null)}>
      {pillars.map((p, i) => {
        const open = active === i;
        return (
          <motion.article
            key={p.id}
            id={p.id}
            data-open={open}
            initial={reduce ? false : { opacity: 0, rotateY: -26 }}
            whileInView={{ opacity: 1, rotateY: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1, delay: i * 0.14, ease: [0.2, 0.7, 0.2, 1] }}
            style={{ transformPerspective: 1400, flexGrow: open ? 2.4 : 1, flexBasis: 0 }}
            className="group relative min-h-0 overflow-hidden rounded-2xl transition-[flex-grow] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
            onMouseEnter={() => setActive(i)}
          >
            {/* clean photo: no tint, no dark overlay */}
            <img
              src={p.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-110 object-cover transition-transform duration-[1600ms] ease-out group-data-[open=true]:scale-100"
            />

            {/* solid label panel keeps text readable on any photo */}
            <div className="absolute inset-x-3 bottom-3 rounded-xl bg-ivory p-5 text-wine-900 md:inset-x-6 md:bottom-6 md:p-8">
              <p className="text-xs font-bold tracking-[0.3em] text-crimson">0{i + 1}</p>
              <h3 className="mt-2 text-2xl md:text-3xl lg:text-4xl">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`${p.id}-panel`}
                  onClick={() => setActive(open ? null : i)}
                  onFocus={() => setActive(i)}
                  className="text-left"
                >
                  {p.title}
                </button>
              </h3>

              <div id={`${p.id}-panel`} className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-data-[open=true]:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <p className="mt-4 max-w-md text-muted">{p.blurb}</p>
                  <ul className="mt-4 hidden max-w-lg gap-x-6 gap-y-1.5 text-sm text-wine-900 md:grid md:grid-cols-2">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-center gap-2"><span className="h-px w-4 bg-crimson" />{it}</li>
                    ))}
                  </ul>
                  <a href={p.href} tabIndex={open ? 0 : -1} className="btn btn-dark btn-sm mt-6">
                    Explore {p.title} <span className="arrow" aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
