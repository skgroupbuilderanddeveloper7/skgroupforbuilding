import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Layers, MapPin, TrainFront } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { RouteArt } from '../components/art.jsx';
import { projects } from '../data/projectData.js';
import usePageMeta from '../lib/usePageMeta.js';

export default function LocationPage() {
  usePageMeta('Location & Connectivity', 'S.K. Group projects: just beside Shelu Railway Station, Shelu, and on Badlapur–Karjat Road, Maharashtra.');
  const [id, setId] = useState(projects[0].id);
  const p = projects.find((x) => x.id === id);
  const q = encodeURIComponent(p.mapQuery);
  const embedUrl = p.mapEmbed || `https://www.google.com/maps?q=${q}&output=embed`;
  const searchUrl = p.mapLink || `https://www.google.com/maps/search/?api=1&query=${q}`;

  return (
    <>
      <PageHeader crumb="Location" title="Our Project Locations" subtitle="Shelu, just beside the railway station, and Badlapur–Karjat Road." Art={RouteArt} />
      <section className="bg-luxe py-14 sm:py-24">
        <div className="container-x">
          <div className="mx-auto mb-10 flex max-w-xl gap-2 rounded-full border border-gold/40 bg-white p-1.5 shadow-card" role="tablist" aria-label="Choose project">
            {projects.map((x) => (
              <button key={x.id} role="tab" aria-selected={x.id === id} onClick={() => setId(x.id)}
                className={`relative flex-1 rounded-full px-3 py-3 text-xs font-bold sm:text-sm ${x.id === id ? 'text-navy' : 'text-navy/60 hover:text-navy'}`}>
                {x.id === id && <motion.span layoutId="loc-tab" className="absolute inset-0 rounded-full bg-gold-gradient shadow-gold" />}
                <span className="relative">{x.short}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
              <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-navy p-7 text-white shadow-xl sm:p-12">
                <span className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/10" />
                <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
                  <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gold-gradient text-navy sm:h-28 sm:w-28">
                    {p.advantage ? <TrainFront size={44} strokeWidth={1.6} /> : <MapPin size={44} strokeWidth={1.6} />}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gold-light">{p.name}</p>
                    {p.advantage ? (
                      <>
                        <h2 className="mt-1 text-3xl font-bold min-[400px]:text-4xl sm:text-5xl">Shelu Railway Station</h2>
                        <p className="mt-2 font-display text-3xl font-bold text-gold sm:text-4xl">Just Beside the Project</p>
                      </>
                    ) : (
                      <>
                        <h2 className="mt-1 text-3xl font-bold min-[400px]:text-4xl sm:text-5xl">{p.location}</h2>
                        <p className="mt-2 flex items-center gap-2 font-display text-2xl font-bold text-gold sm:text-3xl"><Layers size={26} /> {p.totalArea} · {p.type}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-10 overflow-hidden rounded-2xl border-2 border-gold/40 bg-white shadow-xl sm:mt-14">
                <div className="flex flex-col items-start justify-between gap-3 bg-navy px-5 py-4 text-white sm:flex-row sm:items-center">
                  <p className="flex items-start gap-2 text-sm"><MapPin size={18} className="mt-0.5 shrink-0 text-gold" /> {p.location}</p>
                  <a href={searchUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full !py-2 sm:w-auto"><ExternalLink size={16} /> Open in Google Maps</a>
                </div>
                <iframe key={p.id} title={`Map for ${p.name}`} src={embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-72 w-full border-0 sm:h-[30rem]" allowFullScreen />
              </div>
              <p className="mt-3 text-center text-xs text-ink/55">{p.mapLink ? 'Map shows the exact project pin shared by S.K. Group.' : 'The map is a Google Maps search for this location.'} Please call us if you need site directions.</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <CtaBand title="Want directions to the site?" text="Call or WhatsApp us and we will guide you to the project you are interested in." />
    </>
  );
}
