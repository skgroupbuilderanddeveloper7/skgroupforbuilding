import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import PlotCard from '../components/PlotCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { BlueprintArt } from '../components/art.jsx';
import { plots, projects } from '../data/projectData.js';
import usePageMeta from '../lib/usePageMeta.js';

const tabs = [{ id: 'all', label: 'All Plots' }, ...projects.map((p) => ({ id: p.id, label: p.short }))];

export default function Plots() {
  usePageMeta('Premium Plots', 'Residential and commercial plots in Shelu and on Badlapur–Karjat Road. Plots from 500 sq. ft. Shelu ₹850, commercial ₹1,600 and residential ₹1,150 per sq. ft.');
  const [tab, setTab] = useState('all');
  const shown = plots.filter((p) => tab === 'all' || p.project === tab);

  return (
    <>
      <PageHeader crumb="Plots" title="Explore Our Premium Plots" subtitle="Find the right residential or commercial plot in our two new projects." Art={BlueprintArt} />
      <section className="bg-luxe pb-16 sm:pb-28">
        <div className="container-x">
          <div className="relative z-10 -mt-10 mb-12 grid gap-4 sm:mb-14 md:grid-cols-2">
            {projects.map((p) => (
              <div key={p.id} className="rounded-2xl border border-gold/40 bg-white p-5 shadow-xl sm:p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-dark">{p.name}</p>
                <p className="mt-2 flex items-start gap-2 text-sm font-semibold text-navy"><MapPin size={16} className="mt-0.5 shrink-0 text-gold-dark" /> {p.location}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-xs text-ink/55">Total land area</dt><dd className="font-semibold text-navy">{p.totalArea}</dd></div>
                  <div><dt className="text-xs text-ink/55">Plot sizes</dt><dd className="font-semibold text-navy">From {p.startingSize}</dd></div>
                  <div className="col-span-2"><dt className="text-xs text-ink/55">Property type</dt><dd className="font-semibold text-navy">{p.type}</dd></div>
                </dl>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.pricing.map((x) => <span key={x.label} className="rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white"><span className="text-gold-light">{x.price}</span> {x.unit} · {x.label}</span>)}
                </div>
              </div>
            ))}
          </div>

          <LayoutGroup>
            <div className="mb-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="tablist" aria-label="Filter plots">
              {tabs.map((t) => (
                <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                  className={`relative rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-6 ${tab === t.id ? 'text-navy' : 'text-navy/70 hover:text-navy'}`}>
                  {tab === t.id && <motion.span layoutId="plot-tab" className="absolute inset-0 rounded-full bg-gold-gradient shadow-gold" />}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>
            <motion.div layout className="grid gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">{shown.map((p) => <PlotCard key={p.id} plot={p} />)}</AnimatePresence>
            </motion.div>
          </LayoutGroup>

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-ink/60">Prices shown are advertised per sq. ft. rates. Please contact S.K. Group to confirm current pricing and availability.</p>
        </div>
      </section>
      <CtaBand title="Found a plot you like?" text="Tell us which project and plot size you are interested in and we will share the details." />
    </>
  );
}
