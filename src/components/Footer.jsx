import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { Mail, MapPin, Phone } from 'lucide-react';
import { images } from '../assets/images';
import { company, navLinks } from '../data/projectData.js';
import { mailLink, telLink, waLink } from '../lib/utils.js';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-gold bg-gradient-to-br from-navy via-navy to-forest-800 text-white">
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 animate-spin-slower rounded-full border border-dashed border-gold/25" />

      <div className="container-x relative pt-12 sm:pt-16">
        <div className="rounded-2xl bg-gold-gradient p-6 text-navy shadow-gold sm:p-8">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="font-display text-2xl font-bold sm:text-3xl">Interested in our new projects?</p>
              <p className="text-sm font-medium text-navy/80">Call or WhatsApp us for plot sizes, current pricing and site visits.</p>
            </div>
            <div className="flex w-full flex-col gap-3 min-[420px]:flex-row md:w-auto">
              <a href={telLink} className="btn bg-navy text-white hover:bg-navy-800"><Phone size={18} /> {company.phoneDisplay}</a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn bg-white text-navy hover:bg-ivory"><FaWhatsapp size={18} /> WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="grid gap-10 pb-12 pt-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.4fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={images.logo} alt="S.K. Group logo" className="h-16 w-16 rounded-lg ring-1 ring-gold/50" loading="lazy" />
              <p className="font-display text-xl font-bold leading-tight sm:text-2xl">{company.officialName}</p>
            </div>
            <p className="mt-5 font-display text-xl italic text-gold-light">{company.tagline}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">Residential and commercial plots in Shelu (just beside Shelu Railway Station) and on Badlapur–Karjat Road.</p>
          </div>
          <div>
            <h3 className="font-display text-2xl text-gold-light">Quick Links</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm md:grid-cols-1">
              {navLinks.map((l) => <li key={l.to}><Link to={l.to} className="text-white/75 transition hover:text-gold">{l.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-2xl text-gold-light">Contact</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-gold" /> Just Beside Shelu Railway Station, Shelu, Maharashtra</li>
              <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-gold" /> Badlapur–Karjat Road</li>
              <li><a href={telLink} className="flex gap-3 hover:text-gold"><Phone size={18} className="shrink-0 text-gold" /> {company.phoneDisplay}</a></li>
              <li><a href={mailLink()} className="flex gap-3 break-all hover:text-gold"><Mail size={18} className="shrink-0 text-gold" /> {company.email}</a></li>
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-gold"><FaWhatsapp size={18} className="shrink-0 text-gold" /> Chat on WhatsApp</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="relative border-t border-gold/25 py-5 text-center text-xs text-white/60">© 2026 S.K. Group Builders & Developers. All Rights Reserved.</div>
    </footer>
  );
}
