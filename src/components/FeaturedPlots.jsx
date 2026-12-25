import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { animate, motion, useMotionValue } from 'framer-motion';
import { ArrowRight, MoveHorizontal } from 'lucide-react';
import PlotCard from './PlotCard.jsx';
import SectionHeading from './SectionHeading.jsx';
import { plots } from '../data/projectData.js';

const AUTOPLAY_MS = 4000;

/** Plot carousel: slides automatically every 4 seconds, and can be dragged / swiped */
export default function FeaturedPlots() {
  const outer = useRef(null);
  const inner = useRef(null);
  const x = useMotionValue(0);
  const [limit, setLimit] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const measure = () => { if (outer.current && inner.current) setLimit(Math.min(0, outer.current.offsetWidth - inner.current.offsetWidth)); };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    if (paused || limit === 0) return undefined;
    const id = setInterval(() => {
      const kids = inner.current?.children;
      if (!kids || kids.length < 2) return;
      const step = kids[1].offsetLeft - kids[0].offsetLeft;
      let next = x.get() - step;
      if (next < limit - 8) next = 0; // loop back to the first card
      animate(x, Math.max(next, limit), { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, limit, x]);

  return (
    <section className="bg-white py-16 sm:py-28">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-x-6">
          <SectionHeading align="left" eyebrow="Residential & Commercial" title="Explore Our Premium Plots" subtitle="Find the right plot in our new Shelu and Badlapur–Karjat Road projects." />
          <Link to="/plots" className="btn btn-gold group mb-10 w-full sm:mb-14 sm:w-auto">View all plots <ArrowRight size={18} className="transition group-hover:translate-x-1" /></Link>
        </div>
        <p className="-mt-4 mb-4 flex items-center gap-2 text-sm text-gold-dark"><MoveHorizontal size={16} /> Auto-slides every 4 seconds · drag or swipe to browse</p>
      </div>
      <div ref={outer} className="overflow-hidden"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)} onPointerLeave={(e) => e.pointerType === 'mouse' && setPaused(false)}>
        <motion.div ref={inner} style={{ x }} drag="x" dragConstraints={{ left: limit, right: 0 }} dragElastic={0.12}
          onDragStart={() => setPaused(true)} onDragEnd={() => setPaused(false)}
          className="flex w-max cursor-grab gap-4 px-5 pb-6 active:cursor-grabbing sm:gap-6 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-8">
          {plots.map((p) => <div key={p.id} className="w-[16.5rem] min-[400px]:w-[18.5rem] sm:w-[22rem]"><PlotCard plot={p} compact /></div>)}
        </motion.div>
      </div>
    </section>
  );
}
