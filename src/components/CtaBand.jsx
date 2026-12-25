import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { images } from '../assets/images';
import { company } from '../data/projectData.js';
import { telLink, waLink } from '../lib/utils.js';

/** Parallax call-to-action over the landscape image */
export default function CtaBand({ title = 'Ready to visit our project sites?', text = 'Ask about plot sizes, current pricing and availability. We will help you plan a site visit.' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-navy py-16 text-center text-white sm:py-32">
      <motion.img src={images.heroWide} alt="" aria-hidden="true" style={{ y }} className="absolute inset-0 -z-10 h-[124%] w-full -translate-y-[10%] object-cover opacity-40" loading="lazy" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy via-navy/70 to-navy" />
      <div className="container-x">
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-3xl font-bold min-[400px]:text-4xl sm:text-6xl">{title}</motion.h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">{text}</p>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#1FA855] !px-8 !py-4 text-white hover:brightness-110"><FaWhatsapp size={20} /> WhatsApp Us</a>
          <a href={telLink} className="btn btn-gold !px-8 !py-4"><Phone size={18} /> {company.phoneDisplay}</a>
          <Link to="/contact" className="btn btn-outline-light !px-8 !py-4">Send an Enquiry</Link>
        </div>
      </div>
    </section>
  );
}
