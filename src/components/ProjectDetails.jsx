import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, CheckCircle2, ExternalLink, Layers, LayoutGrid, Mail, MapPin, Phone, Ruler, Tag, TrainFront } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import SectionHeading from './SectionHeading.jsx';
import { images } from '../assets/images';
import { company, projects } from '../data/projectData.js';
import { mailLink, telLink, waLink } from '../lib/utils.js';

function buildRows(p) {
  const rows = [
    { icon: MapPin, label: 'Project Location', value: p.location },
    { icon: Layers, label: 'Total Land Area', value: p.totalArea },
    { icon: Ruler, label: 'Plot Sizes', value: `Starting from ${p.startingSize}` },
  ];
  if (p.plotOptions) rows.push({ icon: LayoutGrid, label: 'Plot Options', value: p.plotOptions });
  p.pricing.forEach((x) => rows.push({ icon: Tag, label: p.pricing.length > 1 ? `Price – ${x.label}` : 'Price', value: `${x.price} ${x.unit}` }));
  rows.push({ icon: Building2, label: 'Property Type', value: p.type });
  if (p.advantage) rows.push({ icon: TrainFront, label: 'Location Advantage', value: p.advantage });
  return rows;
}

export default function ProjectDetails() {
  const [id, setId] = useState(projects[0].id);
  const p = projects.find((x) => x.id === id);
  const rows = buildRows(p);

  return (
    <section className="bg-luxe py-16 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Our New Projects" title="Project Details" subtitle="Everything about the new S.K. Group plot projects, in one place." />

        <div className="mx-auto mb-10 flex max-w-xl gap-2 rounded-full border border-gold/40 bg-white p-1.5 shadow-card sm:mb-14" role="tablist" aria-label="Choose project">
          {projects.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === id} onClick={() => setId(x.id)}
              className={`relative flex-1 rounded-full px-3 py-3 text-xs font-bold transition-colors sm:text-sm ${x.id === id ? 'text-navy' : 'text-navy/60 hover:text-navy'}`}>
              {x.id === id && <motion.span layoutId="proj-tab" className="absolute inset-0 rounded-full bg-gold-gradient shadow-gold" />}
              <span className="relative">{x.short}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={p.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }}
            className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] border-2 border-gold/60" />
              <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
                <img src={images[p.image]} alt={`Illustration for the ${p.short} project`} loading="lazy" className="aspect-[4/5] w-full object-cover sm:aspect-[4/3] lg:aspect-[4/5]" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-gold-gradient px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-navy">New Project</span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="font-display text-3xl font-bold sm:text-4xl">{p.short}</p>
                  <p className="text-sm text-white/80">{p.totalArea} · {p.type}</p>
                  <div className="mt-3 space-y-1">
                    {p.pricing.map((x) => (
                      <p key={x.label}><span className="font-display text-3xl font-bold text-gold-light">{x.price}</span> <span className="text-sm">{x.unit}{p.pricing.length > 1 ? ` – ${x.label}` : ' (advertised starting price)'}</span></p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <ul className="divide-y divide-gold/25 overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-card">
                {rows.map((r, i) => (
                  <motion.li key={r.label} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: i * 0.05 }}
                    className="flex items-start gap-4 p-4 transition hover:bg-ivory sm:items-center sm:p-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-gold"><r.icon size={20} /></span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-dark">{r.label}</p>
                      <p className="font-semibold leading-snug text-navy">{r.value}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>

              {p.mapLink && (
                <a href={p.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark mt-5 w-full"><ExternalLink size={18} /> View project location on Google Maps</a>
              )}

              {p.highlights.length > 0 && (
                <div className="mt-5 rounded-2xl border border-gold/40 bg-forest p-5 text-white sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">Key Highlights</p>
                  <ul className="mt-3 space-y-2.5">
                    {p.highlights.map((h) => <li key={h} className="flex items-start gap-3 text-sm font-medium sm:text-base"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold-light" /> {h}</li>)}
                  </ul>
                </div>
              )}

              <div className="mt-5 rounded-2xl bg-navy p-5 text-white sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">Official contact</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <a href={telLink} className="flex items-center gap-3 text-sm font-semibold hover:text-gold"><Phone size={18} className="shrink-0 text-gold" /> {company.phoneDisplay}</a>
                  <a href={mailLink()} className="flex items-center gap-3 break-all text-sm font-semibold hover:text-gold"><Mail size={18} className="shrink-0 text-gold" /> {company.email}</a>
                </div>
                <div className="mt-5 flex flex-col gap-3 min-[420px]:flex-row">
                  <a href={telLink} className="btn btn-gold flex-1"><Phone size={18} /> Call Now</a>
                  <a href={waLink(`Hello S.K. Group, I am interested in your ${p.short} project. Please share plot sizes, pricing and site visit details.`)} target="_blank" rel="noopener noreferrer" className="btn flex-1 bg-[#1FA855] text-white hover:brightness-110"><FaWhatsapp size={18} /> WhatsApp</a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
