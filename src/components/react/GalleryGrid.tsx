import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface Item { src: string; alt: string; large?: boolean }

export default function GalleryGrid({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? o : (o + 1) % items.length));
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? o : (o - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, items.length]);

  return (
    <>
      <ul className="grid grid-flow-dense grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {items.map((it, i) => (
          <motion.li
            key={it.src}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
            className={it.large ? 'col-span-2 row-span-2' : ''}
          >
            <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${it.alt}`} className="group relative block aspect-square w-full overflow-hidden rounded-xl bg-wine-900">
              <img src={it.src} alt={it.alt} width={800} height={800} loading="lazy" className="h-full w-full object-cover transition duration-[1300ms] ease-out group-hover:scale-[1.08]" />
              <span aria-hidden="true" className="absolute inset-3 rounded-lg border border-rose-soft/0 transition-colors duration-500 group-hover:border-rose-soft/80" />
              <span aria-hidden="true" className="absolute bottom-4 left-4 translate-y-3 rounded-md bg-ivory px-3 py-2 text-xs font-bold uppercase tracking-[0.22em] text-wine-900 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">View</span>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-wine-950/95 p-4 backdrop-blur"
            onClick={() => setOpen(null)}
          >
            <motion.img
              key={open}
              src={items[open].src}
              alt={items[open].alt}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="max-h-[86vh] max-w-full rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center text-sm text-white/80">{items[open].alt}</p>
            <button type="button" autoFocus aria-label="Close" onClick={() => setOpen(null)} className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/40 text-2xl text-white hover:bg-white hover:text-wine-950">×</button>
            <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + items.length) % items.length); }} className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl border border-white/40 text-2xl text-white hover:bg-white hover:text-wine-950">‹</button>
            <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % items.length); }} className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl border border-white/40 text-2xl text-white hover:bg-white hover:text-wine-950">›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
