import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Card { id: string; title: string; image: string; href: string; items: string[] }

const slugOf = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function FlipCard({ c, i }: { c: Card; i: number }) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.1 + Math.floor(i / 3) * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
      className="[perspective:1400px]"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setFlipped(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setFlipped(false)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: reduce ? 0 : 0.85, ease: [0.2, 0.7, 0.2, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative aspect-square w-full"
      >
        {/* FRONT: clean photo + solid label */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl [backface-visibility:hidden]">
          <img src={c.image} alt="" loading="lazy" width={800} height={800} className="h-full w-full object-cover" />
          <button
            type="button"
            aria-pressed={flipped}
            onClick={() => setFlipped((f) => !f)}
            className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl bg-ivory px-4 py-3 text-left text-wine-900"
          >
            <span>
              <span className="block text-[0.65rem] font-bold tracking-[0.3em] text-crimson">0{i + 1}</span>
              <span className="mt-0.5 block font-serif text-lg leading-tight md:text-xl">{c.title}</span>
            </span>
            <span aria-hidden="true" className="text-xl text-crimson">↻</span>
          </button>
        </div>

        {/* BACK: details */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl p-5 text-white [backface-visibility:hidden] [transform:rotateY(180deg)] md:p-6"
          style={{ background: 'radial-gradient(420px 300px at 90% 0%, rgba(152,24,32,.7), transparent 65%), linear-gradient(160deg, #2b0b11, #170509)' }}
          onClick={(e) => { if (!(e.target as HTMLElement).closest('a')) setFlipped(false); }}
        >
          <img src="/images/heart-white.png" alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-6 w-36 opacity-[0.07]" />
          <div className="relative">
            <h3 className="font-serif text-xl md:text-2xl">{c.title}</h3>
            <span className="mt-3 block h-px w-10 bg-white/60" />
            <ul className="mt-4 space-y-1.5 text-[0.82rem] leading-snug text-white/90 md:text-sm">
              {c.items.map((it) => (
                <li key={it}>
                  <a
                    href={`/services/${slugOf(it)}`}
                    tabIndex={flipped ? 0 : -1}
                    className="group/it -mx-2 flex items-start gap-2 rounded-lg px-2 py-0.5 transition duration-300 hover:bg-white/10 hover:text-white focus-visible:bg-white/10 focus-visible:outline-none"
                  >
                    <span className="mt-2 h-px w-3 shrink-0 bg-white/70 transition-all duration-300 group-hover/it:w-5 group-hover/it:bg-white" />
                    <span className="transition-transform duration-300 group-hover/it:translate-x-0.5">{it}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <a href={c.href} tabIndex={flipped ? 0 : -1} className="btn btn-light btn-sm relative mt-4 self-start">
            Learn more <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </motion.div>
    </motion.li>
  );
}

export default function ServiceFlipCards({ cards }: { cards: Card[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
      {cards.map((c, i) => <FlipCard key={c.id} c={c} i={i} />)}
    </ul>
  );
}
