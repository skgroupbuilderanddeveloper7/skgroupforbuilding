import { useEffect, useRef } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import Icon from './icons.jsx';
import SectionHeading from './SectionHeading.jsx';
import { stats } from '../data/projectData.js';

function Counter({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, value, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => { if (ref.current) ref.current.textContent = `${prefix}${Math.round(v)}${suffix}`; } });
    return () => c.stop();
  }, [inView, value, prefix, suffix]);
  return <span ref={ref}>{`${prefix}${value}${suffix}`}</span>;
}

export default function ProjectHighlights() {
  return (
    <section className="relative overflow-hidden bg-forest py-16 text-white sm:py-28">
      <svg className="pointer-events-none absolute -left-40 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 animate-spin-slower" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r="48" stroke="#C49A35" strokeOpacity=".35" strokeWidth=".2" strokeDasharray="2 2" />
        <circle cx="50" cy="50" r="38" stroke="#C49A35" strokeOpacity=".25" strokeWidth=".2" />
      </svg>
      <div className="container-x relative">
        <SectionHeading light eyebrow="At a Glance" title="Project Highlights" subtitle="Our two new projects in numbers." />
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div key={s.caption} initial={{ opacity: 0, rotateX: -50, y: 40 }} whileInView={{ opacity: 1, rotateX: 0, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }} style={{ transformPerspective: 800 }}
              className="group relative overflow-hidden rounded-2xl border border-gold/40 bg-forest-800 p-5 text-center transition hover:border-gold sm:p-8">
              <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold/10 transition group-hover:scale-150" />
              <Icon name={s.icon} size={26} className="relative mx-auto text-gold-light/80" />
              <p className="relative mt-4 bg-gold-gradient bg-clip-text font-display text-4xl font-bold text-transparent min-[400px]:text-5xl sm:text-6xl">{s.text ? s.text : <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />}</p>
              <p className="relative mt-1 font-semibold">{s.label}</p>
              <p className="relative mt-1 text-sm text-white/65">{s.caption}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
