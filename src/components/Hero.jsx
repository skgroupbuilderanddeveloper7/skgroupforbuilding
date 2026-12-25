import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Icon from './icons.jsx';
import { images } from '../assets/images';
import { getProject, heroSlides } from '../data/projectData.js';
import { waLink } from '../lib/utils.js';

const AUTOPLAY = 2000;
const dust = Array.from({ length: 18 }, (_, i) => ({ left: (i * 37) % 100, top: (i * 53) % 80, size: 2 + (i % 4), dur: 5 + (i % 7), delay: (i % 5) * 0.6 }));

function MaskWords({ text, wordClass = '', delay = 0 }) {
  return (
    <span className="block">
      {text.split(' ').map((w, i) => (
        <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.14em] align-bottom">
          <motion.span className={`inline-block ${wordClass}`} initial={{ y: '110%' }} animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
        </span>
      ))}
    </span>
  );
}

const rise = (d = 0) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] } });

const variants = {
  enter: (d) => ({ x: d > 0 ? '55%' : '-55%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d) => ({ x: d > 0 ? '-55%' : '55%', opacity: 0 }),
};

function Slide({ slide, base }) {
  const project = getProject(slide.projectId);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 14 });
  const onMove = (e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); };
  const onLeave = () => { mx.set(0); my.set(0); };
  const single = project.pricing.length === 1;
  const enquiry = `Hello S.K. Group, I am interested in your ${project.name.replace('New Project – ', '')} project. Please share more details about plot sizes, pricing and site visit.`;

  return (
    <div className="relative flex min-h-full flex-col">
      <motion.img src={images[slide.bg]} alt="" aria-hidden="true" initial={{ scale: 1.2 }} animate={{ scale: 1.04 }} transition={{ duration: 18, ease: 'easeOut' }}
        className="absolute inset-0 -z-30 h-full w-full object-cover opacity-80" style={{ objectPosition: slide.bgPos }} fetchpriority="high" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-navy/90 via-navy/45 to-navy" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-navy/95 via-navy/55 to-transparent" />
      <div className="absolute inset-0 -z-20" style={{ background: 'radial-gradient(45% 50% at 10% 0%, rgba(196,154,53,.28), transparent 70%), radial-gradient(40% 55% at 100% 20%, rgba(6,76,59,.75), transparent 70%)' }} />
      <p aria-hidden="true" className="pointer-events-none absolute -right-[4%] top-[16%] -z-10 select-none font-display text-[30vw] font-bold leading-none text-transparent lg:text-[19vw]"
        style={{ WebkitTextStroke: '1px rgba(196,154,53,.28)' }}>{slide.word}</p>
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {dust.map((d, i) => (
          <motion.span key={i} className="absolute rounded-full bg-gold-light" style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size }}
            animate={{ y: [0, -40, 0], opacity: [0.15, 0.9, 0.15] }} transition={{ duration: d.dur, repeat: Infinity, delay: d.delay, ease: 'easeInOut' }} />
        ))}
      </div>

      <div className="container-x relative z-10 grid flex-1 items-center gap-8 pb-6 pt-5 sm:gap-12 sm:pb-10 sm:pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
        <div>
          <motion.div {...rise(base)} className="mb-5 flex flex-wrap items-center gap-2 sm:mb-6">
            <span className="rounded-full bg-gold-gradient px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-navy sm:text-xs">New Project</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-navy/60 px-3.5 py-1.5 text-xs text-gold-light backdrop-blur sm:text-sm"><MapPin size={14} /> {project.short}</span>
          </motion.div>
          <h1 className="text-[2.45rem] font-bold leading-[1] tracking-tight min-[400px]:text-[3.1rem] sm:text-7xl lg:text-[5.4rem]">
            <MaskWords text={slide.lines[0]} delay={base + 0.1} />
            <MaskWords text={slide.lines[1]} delay={base + 0.5} wordClass="bg-gold-gradient bg-clip-text italic text-transparent" />
          </h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: base + 0.9 }} style={{ originX: 0 }} className="my-4 flex items-center gap-2 sm:my-6">
            <span className="h-[3px] w-24 bg-gold-gradient" /><span className="h-2 w-2 rotate-45 bg-gold" />
          </motion.div>
          <motion.p {...rise(base + 0.7)} className="max-w-xl font-sans text-base font-semibold leading-snug min-[400px]:text-lg sm:text-2xl">{slide.sub}</motion.p>
          <motion.p {...rise(base + 0.8)} className="mt-3 line-clamp-3 max-w-xl text-sm leading-relaxed text-white/75 sm:mt-4 sm:line-clamp-none sm:text-lg">{slide.text}</motion.p>
          <motion.div {...rise(base + 0.95)} className="mt-6 flex flex-col gap-3 min-[420px]:flex-row sm:mt-9 sm:gap-4">
            <Link to="/plots" className="btn btn-gold group !px-8 !py-3.5 text-base min-[420px]:flex-1 sm:!py-4 sm:flex-none">Explore Properties <ArrowRight size={18} className="transition group-hover:translate-x-1" /></Link>
            <Link to="/contact" className="btn btn-outline-light !px-8 !py-3.5 text-base backdrop-blur min-[420px]:flex-1 sm:!py-4 sm:flex-none">Contact Us</Link>
          </motion.div>
        </div>

        <motion.aside {...rise(base + 0.6)} onMouseMove={onMove} onMouseLeave={onLeave} className="relative mt-5 w-full max-w-md justify-self-start lg:mt-0 lg:justify-self-end" style={{ perspective: 900 }}>
          <div className="absolute -right-2 -top-12 z-20 h-24 w-24 sm:-right-6 sm:-top-14 sm:h-28 sm:w-28" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
              <defs><path id={`badge-${slide.projectId}`} d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
              <circle cx="60" cy="60" r="58" fill="#06152F" stroke="#C49A35" strokeWidth="1" />
              <text fontSize="9.5" fontWeight="700" fill="#E3C46F"><textPath href={`#badge-${slide.projectId}`} textLength="283" lengthAdjust="spacing">{slide.badge}</textPath></text>
            </svg>
            <MapPin className="absolute inset-0 m-auto text-gold" size={26} />
          </div>
          <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative">
            <div className="absolute -inset-px rounded-[1.75rem] bg-gold-gradient opacity-90" />
            <div className="relative overflow-hidden rounded-[1.75rem] bg-navy/85 p-6 backdrop-blur-xl sm:p-8">
              <span className="pointer-events-none absolute inset-y-0 left-0 w-16 animate-shine bg-white/10 blur-md" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-light">Advertised {single ? 'starting ' : ''}price</p>
              {single ? (
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="bg-gold-gradient bg-clip-text font-display text-6xl font-bold leading-none text-transparent sm:text-7xl">{project.pricing[0].price}</span>
                  <span className="text-lg font-semibold">{project.pricing[0].unit}</span>
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  {project.pricing.map((p) => (
                    <div key={p.label} className="flex items-end justify-between gap-3 border-b border-gold/20 pb-3 last:border-0 last:pb-0">
                      <span className="text-sm font-semibold leading-tight text-white/85">{p.label}</span>
                      <span className="shrink-0 text-right"><span className="bg-gold-gradient bg-clip-text font-display text-4xl font-bold leading-none text-transparent sm:text-5xl">{p.price}</span><span className="block text-[11px] text-white/60">{p.unit}</span></span>
                    </div>
                  ))}
                </div>
              )}
              <div className="my-4 flex items-start gap-3 border-y border-gold/30 py-4 sm:my-5 sm:py-5">
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-gradient text-navy">
                  <motion.span className="absolute inset-0 rounded-full border-2 border-gold" animate={{ scale: [1, 1.8], opacity: [0.8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }} aria-hidden="true" />
                  <MapPin size={20} />
                </span>
                <p className="text-sm leading-snug text-white/80"><span className="block text-xs font-semibold text-gold-light">Project location</span>{project.location}</p>
              </div>
              <p className="text-sm font-semibold text-white/85 sm:hidden">{project.totalArea} · From {project.startingSize} · {project.type}</p>
              <ul className="hidden space-y-3 text-sm sm:block">
                <li className="flex justify-between gap-4"><span className="text-white/65">Total land area</span><span className="font-semibold">{project.totalArea}</span></li>
                <li className="flex justify-between gap-4"><span className="text-white/65">Plot sizes</span><span className="font-semibold">From {project.startingSize}</span></li>
                {project.plotOptions && <li className="flex justify-between gap-4"><span className="text-white/65">Options</span><span className="text-right font-semibold">{project.plotOptions}</span></li>}
                <li className="flex justify-between gap-4"><span className="text-white/65">Property type</span><span className="text-right font-semibold">{project.type}</span></li>
              </ul>
              <a href={waLink(enquiry)} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-5 w-full !py-3.5 sm:mt-6"><FaWhatsapp size={20} /> Enquire on WhatsApp</a>
            </div>
          </motion.div>
        </motion.aside>
      </div>

      <motion.div {...rise(base + 1.1)} className="container-x relative z-10 pb-6 sm:pb-10">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gold/40 bg-gold/30 shadow-2xl backdrop-blur-xl lg:grid-cols-4">
          {slide.stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1.5 bg-navy/80 p-3 min-[400px]:p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-6">
              <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold-light min-[400px]:grid sm:h-12 sm:w-12"><Icon name={s.icon} size={22} /></span>
              <div>
                <dd className="font-display text-base font-bold leading-tight min-[400px]:text-xl sm:text-2xl">{s.value}</dd>
                <dt className="mt-0.5 text-[11px] text-white/65 sm:text-xs">{s.label}</dt>
              </div>
            </div>
          ))}
        </dl>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const N = heroSlides.length;
  const [[index, dir], setSlide] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const first = useRef(true);

  const paginate = useCallback((d) => { first.current = false; setSlide(([i]) => [(i + d + N) % N, d]); }, [N]);

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => paginate(1), AUTOPLAY);
    return () => clearTimeout(t);
  }, [index, paused, paginate]);

  const slide = heroSlides[index];
  const base = first.current ? 0.8 : 0.25;

  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy pt-[4.5rem] text-white lg:pt-[6.5rem]"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)} onPointerLeave={(e) => e.pointerType === 'mouse' && setPaused(false)} aria-roledescription="carousel" aria-label="Featured projects">

      {/* slides: slide in / slide out, swipe on touch */}
      <div className="relative flex flex-1 flex-col">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div key={slide.projectId} custom={dir} variants={variants} initial="enter" animate="center" exit="exit"
            transition={{ x: { duration: 0.75, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.45 } }}
            drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.18} dragDirectionLock
            onDragStart={() => setPaused(true)} onDragEnd={(_, info) => { setPaused(false); if (info.offset.x < -90) paginate(1); else if (info.offset.x > 90) paginate(-1); }}
            className="flex flex-1 flex-col">
            <Slide slide={slide} base={base} />
          </motion.div>
        </AnimatePresence>

        <button onClick={() => paginate(-1)} aria-label="Previous project" className="absolute left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-gold/50 bg-navy/70 text-gold backdrop-blur transition hover:bg-gold hover:text-navy md:grid"><ChevronLeft /></button>
        <button onClick={() => paginate(1)} aria-label="Next project" className="absolute right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-gold/50 bg-navy/70 text-gold backdrop-blur transition hover:bg-gold hover:text-navy md:grid"><ChevronRight /></button>
      </div>
    </section>
  );
}
