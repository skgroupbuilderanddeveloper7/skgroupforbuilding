import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { getProject } from '../data/projectData.js';

function Train() {
  const coach = (x) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <rect x="0" y="6" width="92" height="38" rx="7" fill="#102A55" stroke="#C49A35" strokeWidth="1.5" />
      <rect x="0" y="28" width="92" height="4" fill="#C49A35" />
      {[10, 34, 58].map((wx) => <rect key={wx} x={wx} y="13" width="20" height="11" rx="2.5" fill="#E3C46F" fillOpacity=".85" />)}
      <circle cx="18" cy="46" r="5" fill="#06152F" stroke="#C49A35" /><circle cx="74" cy="46" r="5" fill="#06152F" stroke="#C49A35" />
    </g>
  );
  return (
    <svg viewBox="0 0 300 54" className="h-12 w-[19rem] sm:h-14 sm:w-[24rem]" aria-hidden="true">
      {[0, 98, 196].map(coach)}
      <path d="M290 6 h6 a4 4 0 0 1 4 4 v30 a4 4 0 0 1 -4 4 h-6z" fill="#C49A35" />
    </svg>
  );
}

/** Home page: the Shelu Railway Station advantage, with a train rolling along the track */
export default function StationTeaser() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Shelu Project · Location Advantage" title="Just Beside Shelu Railway Station" subtitle={getProject('shelu').location} />
            </div>

      <div className="relative mt-12 sm:mt-16" aria-hidden="true">
        <div className="relative h-16 overflow-hidden sm:h-20">
          <motion.div className="absolute bottom-2 left-0" initial={{ x: '-110%' }} whileInView={{ x: '110vw' }} viewport={{ once: false }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear', repeatDelay: 1.5 }}>
            <Train />
          </motion.div>
        </div>
        <div className="h-1.5 bg-navy" />
        <div className="h-3 bg-[repeating-linear-gradient(90deg,#C49A35_0_6px,transparent_6px_22px)] opacity-70" />
      </div>

      <div className="container-x mt-10 text-center sm:mt-14">
        <Link to="/location" className="btn btn-outline-dark group">See the map <ArrowRight size={18} className="transition group-hover:translate-x-1" /></Link>
      </div>
    </section>
  );
}
