import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Icon from './icons.jsx';
import SectionHeading from './SectionHeading.jsx';
import { whyChoose } from '../data/projectData.js';

/** Sticky heading on the left, cards sliding in from the right */
export default function WhyTeaser() {
  return (
    <section className="bg-navy py-16 text-white sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading light align="left" eyebrow="Why S.K. Group" title="Why Choose S.K. Group?" subtitle="Residential and commercial plot options, multiple sizes and clear advertised pricing across our two new projects." />
          <Link to="/why-choose-us" className="btn btn-gold group mt-8">Learn more <ArrowRight size={18} className="transition group-hover:translate-x-1" /></Link>
        </div>
        <div className="grid gap-4 min-[560px]:grid-cols-2">
          {whyChoose.map((w, i) => (
            <motion.div key={w.title} initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }} className="rounded-2xl border border-gold/25 bg-navy-800 p-6 transition-colors hover:border-gold">
              <Icon name={w.icon} size={28} className="text-gold" strokeWidth={1.6} />
              <h3 className="mt-4 text-2xl font-bold">{w.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/65">{w.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
