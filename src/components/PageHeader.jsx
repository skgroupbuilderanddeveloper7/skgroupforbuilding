import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const rise = (d = 0) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.5 + d, ease: [0.22, 1, 0.36, 1] } });

export default function PageHeader({ title, subtitle, crumb, Art }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-[4.5rem] text-white lg:pt-[6.5rem]">
      <div className="absolute inset-0 -z-10"
        style={{ background: 'radial-gradient(50% 70% at 8% 0%, rgba(196,154,53,.25), transparent 70%), radial-gradient(45% 70% at 100% 100%, rgba(6,76,59,.9), transparent 70%)' }} />
      <div className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{ backgroundImage: 'repeating-linear-gradient(115deg,#C49A35 0 1px,transparent 1px 64px)' }} />
      <div className="pointer-events-none absolute -right-16 top-24 -z-10 h-60 w-60 opacity-30 md:hidden" aria-hidden="true">{Art && <Art />}</div>
      <div className="container-x relative grid items-center gap-6 py-12 sm:py-20 md:grid-cols-[1.3fr_0.7fr]">
        <div>
          <motion.nav {...rise()} aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-sm text-white/60">
            <Link to="/" className="hover:text-gold">Home</Link><ChevronRight size={14} /><span className="text-gold-light">{crumb}</span>
          </motion.nav>
          <motion.h1 {...rise(0.1)} className="text-[2.4rem] font-bold leading-[1.05] min-[400px]:text-5xl sm:text-6xl lg:text-7xl">{title}</motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 1 }} style={{ originX: 0 }} className="my-6 h-[3px] w-24 bg-gold-gradient" />
          <motion.p {...rise(0.25)} className="max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{subtitle}</motion.p>
        </div>
        <div className="mx-auto hidden h-72 w-full max-w-sm md:block lg:h-80">{Art && <Art />}</div>
      </div>
      <div className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
    </section>
  );
}
