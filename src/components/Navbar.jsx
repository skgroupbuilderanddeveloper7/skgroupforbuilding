import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { images } from '../assets/images';
import { company, navLinks } from '../data/projectData.js';
import { mailLink, telLink, waLink } from '../lib/utils.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-navy/95 shadow-xl backdrop-blur-md' : 'bg-navy/60 backdrop-blur-sm'}`}>
      {/* contact strip (desktop) */}
      <div className={`hidden overflow-hidden border-b border-gold/20 bg-navy-800/80 text-xs text-white/75 transition-all duration-300 lg:block ${scrolled ? 'max-h-0 border-0' : 'max-h-10'}`}>
        <div className="container-x flex h-9 items-center justify-between">
          <p className="flex items-center gap-2"><MapPin size={13} className="text-gold" /> {company.location}</p>
          <div className="flex items-center gap-6">
            <a href={telLink} className="flex items-center gap-1.5 hover:text-gold"><Phone size={13} className="text-gold" /> {company.phoneDisplay}</a>
            <a href={mailLink()} className="flex items-center gap-1.5 hover:text-gold"><Mail size={13} className="text-gold" /> {company.email}</a>
          </div>
        </div>
      </div>
      <div className="h-0.5 bg-gold-gradient" />
      <nav className="container-x flex h-[4.25rem] items-center justify-between" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-3" aria-label="S.K. Group – home">
          <img src={images.logo} alt="S.K. Group logo" className="h-11 w-11 rounded-lg ring-1 ring-gold/50 sm:h-12 sm:w-12" />
          <span className="text-left leading-tight">
            <span className="block font-display text-lg font-bold text-white sm:text-xl">S.K. GROUP</span>
            <span className="block text-[8.5px] font-semibold tracking-[0.2em] text-gold sm:text-[10px] sm:tracking-[0.22em]">BUILDERS & DEVELOPERS</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `relative block py-1 text-sm font-medium transition-colors hover:text-gold ${isActive ? 'text-gold' : 'text-white/85'}`}>
                {({ isActive }) => (<>{l.label}{isActive && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-1 h-0.5 bg-gold" />}</>)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-gold relative hidden overflow-hidden !py-2.5 sm:inline-flex">
            <span className="absolute inset-y-0 left-0 w-8 animate-shine bg-white/50 blur-sm" aria-hidden="true" />
            <span className="relative">Get in Touch</span>
          </a>
          <a href={telLink} aria-label="Call S.K. Group" className="rounded-lg bg-gold-gradient p-2 text-navy sm:hidden"><Phone size={21} /></a>
          <button className="rounded-lg border border-gold/40 p-2 text-white lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="max-h-[80svh] overflow-y-auto border-t border-gold/20 bg-navy lg:hidden">
            <ul className="container-x flex flex-col py-2">
              {navLinks.map((l, i) => (
                <motion.li key={l.to} initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `block border-b border-white/10 py-3.5 text-base font-medium ${isActive ? 'text-gold' : 'text-white/90'}`}>{l.label}</NavLink>
                </motion.li>
              ))}
              <li className="py-4"><a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full">Get in Touch on WhatsApp</a></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
