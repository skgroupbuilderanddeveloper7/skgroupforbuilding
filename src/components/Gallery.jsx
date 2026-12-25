import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, FolderOpen, Play, X } from 'lucide-react';
import media from 'virtual:gallery-media';
import SectionHeading from './SectionHeading.jsx';

const tabs = ['All', 'Photos', 'Videos'];

/** Shows every photo/video found in public/images (auto-discovered at build time) */
export default function Gallery() {
  const [tab, setTab] = useState('All');
  const [index, setIndex] = useState(null);
  const items = media.filter((m) => tab === 'All' || (tab === 'Photos' ? m.type === 'image' : m.type === 'video'));
  const hasVideo = media.some((m) => m.type === 'video');
  const close = () => setIndex(null);
  const step = useCallback((d) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [index, step]);

  const item = index !== null ? items[index] : null;

  return (
    <section id="gallery" className="bg-luxe py-16 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Photos & Videos" title="Project Gallery" subtitle="Photos and videos from the S.K. Group projects." />

        {media.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-2xl border-2 border-dashed border-gold/50 bg-white p-8 text-center">
            <FolderOpen className="mx-auto text-gold-dark" size={36} />
            <p className="mt-3 font-semibold text-navy">Gallery is empty</p>
            <p className="mt-1 text-sm text-ink/65">Add photos (.jpg, .png, .webp) and videos (.mp4, .webm) to <code className="rounded bg-ivory px-1.5 py-0.5">public/images</code> and they will appear here automatically.</p>
          </div>
        ) : (
          <>
            {hasVideo && (
              <div className="mb-8 flex justify-center gap-2" role="tablist" aria-label="Filter gallery">
                {tabs.map((t) => (
                  <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                    className={`relative rounded-full px-5 py-2 text-sm font-semibold ${tab === t ? 'text-navy' : 'text-navy/65'}`}>
                    {tab === t && <motion.span layoutId="gal-tab" className="absolute inset-0 rounded-full bg-gold-gradient" />}
                    <span className="relative">{t}</span>
                  </button>
                ))}
              </div>
            )}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {items.map((m, i) => (
                <motion.button key={m.src} initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.5, delay: (i % 4) * 0.06 }} onClick={() => setIndex(i)}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-gold/30 bg-navy" aria-label={`Open ${m.type} ${i + 1}`}>
                  {m.type === 'image'
                    ? <img src={m.src} alt={`S.K. Group project photo ${i + 1}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    : <video src={`${m.src}#t=0.1`} preload="metadata" muted playsInline className="h-full w-full object-cover" />}
                  {m.type === 'video' && (
                    <span className="absolute inset-0 grid place-items-center bg-navy/30"><span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-navy shadow-lg"><Play size={22} fill="currentColor" /></span></span>
                  )}
                </motion.button>
              ))}
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {item && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}
            className="fixed inset-0 z-[90] grid place-items-center bg-navy/95 p-3 sm:p-6" role="dialog" aria-modal="true" aria-label="Gallery viewer">
            <button onClick={close} className="absolute right-3 top-3 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-gold hover:text-navy" aria-label="Close"><X /></button>
            {items.length > 1 && <>
              <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-2 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-gold hover:text-navy" aria-label="Previous"><ChevronLeft /></button>
              <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-2 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-gold hover:text-navy" aria-label="Next"><ChevronRight /></button>
            </>}
            <motion.div key={item.src} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="max-h-full max-w-full px-9 sm:px-14">
              {item.type === 'image'
                ? <img src={item.src} alt="S.K. Group project" className="mx-auto max-h-[82vh] max-w-full rounded-lg border border-gold/50 object-contain" />
                : <video src={item.src} controls autoPlay playsInline className="mx-auto max-h-[82vh] max-w-full rounded-lg border border-gold/50" />}
              <p className="mt-3 text-center text-xs text-white/60">{index + 1} / {items.length}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
