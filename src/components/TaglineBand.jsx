import { motion } from 'framer-motion';
import { images } from '../assets/images';
import { company } from '../data/projectData.js';

/** Brand statement band */
export default function TaglineBand() {
  const words = 'Building Better Spaces for a Better Tomorrow'.split(' ');
  return (
    <section className="grain relative isolate overflow-hidden bg-forest py-16 text-center text-white sm:py-24">
      <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(50% 80% at 50% 0%, rgba(196,154,53,.22), transparent 70%)' }} />
      <svg className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 animate-spin-slower" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r="48" stroke="#C49A35" strokeOpacity=".25" strokeWidth=".15" strokeDasharray="1 2" />
      </svg>
      <div className="container-x">
        <motion.img src={images.logo} alt="S.K. Group" initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="mx-auto h-20 w-20 rounded-2xl ring-1 ring-gold/60 sm:h-24 sm:w-24" loading="lazy" />
        <h2 className="mx-auto mt-8 max-w-4xl text-[2.1rem] font-bold italic leading-[1.1] min-[400px]:text-4xl sm:text-6xl lg:text-7xl">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <motion.span className={`inline-block ${i === 1 || i === 5 ? 'text-gold-light' : ''}`} initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
            </span>
          ))}
        </h2>
        <div className="mx-auto mt-8 flex items-center justify-center gap-2" aria-hidden="true"><span className="h-px w-16 bg-gold" /><span className="h-1.5 w-1.5 rotate-45 bg-gold" /><span className="h-px w-16 bg-gold" /></div>
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.22em] text-white/80 sm:text-base">{company.officialName}</p>
      </div>
    </section>
  );
}
