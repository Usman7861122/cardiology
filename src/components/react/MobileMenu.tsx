import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface Item { label: string; href?: string; external?: boolean; children?: Item[] }

// One row. Rows with children open and close (accordion); the label link goes to the section page.
function Row({ item, depth, close }: { item: Item; depth: number; close: () => void }) {
  const [open, setOpen] = useState(false);
  const big = depth === 0;
  const href = item.href ?? item.children?.[0]?.href;
  const text = big ? 'font-serif text-3xl text-white' : depth === 1 ? 'font-serif text-xl text-white/90' : 'text-base text-white/75';

  if (!item.children) {
    return (
      <a href={item.href} onClick={close} {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={`block py-2 transition hover:text-white ${text}`}>
        {item.label}{item.external && <span aria-hidden="true"> ↗</span>}
      </a>
    );
  }
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <a href={href} onClick={close} className={`block flex-1 py-2 transition hover:text-white ${text}`}>{item.label}</a>
        <button type="button" aria-expanded={open} aria-label={`${open ? 'Hide' : 'Show'} ${item.label} links`} onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-white">
          <svg className={`h-3 w-3 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 1l4 4 4-4" /></svg>
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
            <div className="ml-1 space-y-0.5 border-l border-white/20 pb-2 pl-5">
              {item.children.map((c) => <Row key={c.label} item={c} depth={depth + 1} close={close} />)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MobileMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="min-[1360px]:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
        className={`relative z-[70] flex h-11 w-11 items-center justify-center transition-colors ${open ? 'text-white' : 'text-wine-900'}`}
      >
        <span className="relative block h-3.5 w-6">
          <span className={`absolute left-0 h-px w-6 bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
          <span className={`absolute left-0 top-1.5 h-px w-6 bg-current transition-opacity duration-200 ${open ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`absolute left-0 h-px w-6 bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-wine-950 px-8 pb-12 pt-28"
            style={{ background: 'radial-gradient(700px 500px at 80% 0%, rgba(152,24,32,.5), transparent 60%), #170509' }}
          >
            <div className="mx-auto max-w-xl space-y-1">
              {items.map((it) => <Row key={it.label} item={it} depth={0} close={() => setOpen(false)} />)}
              <a href="/contact" onClick={() => setOpen(false)} className="btn btn-appt mt-8 self-start">Request Appointment</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
