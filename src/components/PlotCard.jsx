import { motion } from 'framer-motion';
import { MapPin, MessageCircle, Ruler } from 'lucide-react';
import { images } from '../assets/images';
import { getProject } from '../data/projectData.js';
import { waLink } from '../lib/utils.js';

export default function PlotCard({ plot, compact = false }) {
  const project = getProject(plot.project);
  return (
    <motion.article layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.4 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-card transition duration-500 hover:-translate-y-2 hover:border-gold hover:shadow-2xl">
      <div className="relative overflow-hidden">
        <img src={images[plot.image]} alt={`Illustration for ${plot.title} – ${project.short}`} loading="lazy" draggable="false" style={{ objectPosition: plot.pos }}
          className={`w-full object-cover transition duration-700 group-hover:scale-110 ${compact ? 'aspect-[16/10]' : 'aspect-[4/3]'}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-forest px-3.5 py-1.5 text-xs font-semibold text-white shadow-md">{plot.badge}</span>
        <span className="absolute right-4 top-4 rounded-full bg-gold-gradient px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-navy shadow-md">{project.short}</span>
        <p className="absolute bottom-3 left-4 text-white">
          <span className="font-display text-3xl font-bold text-gold-light">{plot.price}</span>
          <span className="ml-1 text-sm">/ sq. ft.</span>
        </p>
        <span className="pointer-events-none absolute inset-y-0 left-0 w-10 -skew-x-12 bg-white/30 opacity-0 blur-md transition group-hover:animate-shine group-hover:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-2xl font-bold leading-tight text-navy sm:text-3xl">{plot.title}</h3>
        <p className="mt-1 text-sm text-ink/70">{plot.tagline}</p>
        <ul className="mt-4 space-y-2 text-sm text-ink/80">
          <li className="flex gap-2.5"><Ruler size={17} className="mt-0.5 shrink-0 text-gold-dark" /> <span><b className="text-navy">Size:</b> {plot.size}</span></li>
          <li className="flex gap-2.5"><MapPin size={17} className="mt-0.5 shrink-0 text-gold-dark" /> {project.location}</li>
        </ul>
        <div className="mt-auto pt-6">
          <a href={waLink(`Hello S.K. Group, I am interested in ${plot.title} (${plot.size}) at your ${project.short} project (${plot.price} per sq. ft.). Please share current pricing, availability and site visit details.`)}
            target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full"><MessageCircle size={18} /> Enquire Now</a>
        </div>
      </div>
    </motion.article>
  );
}
