import { useEffect, useRef } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { Building2, Hammer, LayoutGrid, Store, TrendingUp } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { getProject } from '../data/projectData.js';
import { waLink } from '../lib/utils.js';

function Money({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return undefined;
    const c = animate(0, value, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => { if (ref.current) ref.current.textContent = `₹${Math.round(v).toLocaleString('en-IN')}`; } });
    return () => c.stop();
  }, [inView, value]);
  return <span ref={ref}>{`₹${value.toLocaleString('en-IN')}`}</span>;
}

const highlightIcons = [TrendingUp, LayoutGrid, Hammer];

/** Badlapur–Karjat Road: pricing + key highlights */
export default function PricingShowcase() {
  const p = getProject('badlapur');
  const cards = [
    { ...p.pricing[0], value: 1600, Icon: Store, dark: true, note: 'For shop development' },
    { ...p.pricing[1], value: 1150, Icon: Building2, dark: false, note: 'For home development' },
  ];
  return (
    <section className="grain relative isolate overflow-hidden bg-navy py-16 text-white sm:py-28">
      <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(50% 60% at 0% 0%, rgba(196,154,53,.22), transparent 70%), radial-gradient(50% 60% at 100% 100%, rgba(6,76,59,.85), transparent 70%)' }} />
      <div className="container-x">
        <SectionHeading light eyebrow="New Project · 27 Guntha" title="Badlapur–Karjat Road" subtitle="Pricing details for residential and commercial plots, starting from 500 Sq. Ft." />

        <div className="mx-auto grid max-w-4xl gap-5 sm:gap-7 md:grid-cols-2">
          {cards.map((c, i) => (
            <motion.div key={c.label} initial={{ opacity: 0, y: 50, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className={`group relative overflow-hidden rounded-3xl p-7 sm:p-9 ${c.dark ? 'border-2 border-gold bg-navy-800 shadow-gold' : 'border border-gold/40 bg-forest'}`}>
              <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/10 transition duration-700 group-hover:scale-[2]" />
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gold-gradient text-navy"><c.Icon size={26} /></span>
              <p className="relative mt-5 text-sm font-bold uppercase tracking-[0.16em] text-gold-light">{c.label}</p>
              <p className="relative mt-2 bg-gold-gradient bg-clip-text font-display text-6xl font-bold leading-none text-transparent sm:text-7xl"><Money value={c.value} /></p>
              <p className="relative mt-2 font-semibold">{c.unit}</p>
              <p className="relative mt-1 text-sm text-white/65">{c.note}</p>
              <a href={waLink(`Hello S.K. Group, I am interested in ${c.label} on Badlapur–Karjat Road (${c.price} ${c.unit}). Please share availability and site visit details.`)} target="_blank" rel="noopener noreferrer" className="btn btn-gold relative mt-6 w-full">Enquire Now</a>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-3">
          {p.highlights.map((h, i) => {
            const Ic = highlightIcons[i];
            return (
              <motion.div key={h} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.6 }}
                className="flex items-start gap-4 rounded-2xl border border-gold/30 bg-white/5 p-5 backdrop-blur transition hover:border-gold">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold-light"><Ic size={22} /></span>
                <p className="font-semibold leading-snug">{h}</p>
              </motion.div>
            );
          })}
        </div>
        <p className="mt-8 text-center text-xs text-white/55">Advertised prices. Please contact S.K. Group to confirm current pricing and availability.</p>
      </div>
    </section>
  );
}
