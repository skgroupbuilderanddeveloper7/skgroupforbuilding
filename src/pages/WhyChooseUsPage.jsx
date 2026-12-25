import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader.jsx';
import Icon from '../components/icons.jsx';
import Gallery from '../components/Gallery.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { RingsArt } from '../components/art.jsx';
import { whyChoose } from '../data/projectData.js';
import usePageMeta from '../lib/usePageMeta.js';

export default function WhyChooseUsPage() {
  usePageMeta('Why Choose S.K. Group', 'Residential and commercial plot options, multiple sizes, clear pricing and a Shelu location just beside the railway station. See photos and videos of the projects.');
  return (
    <>
      <PageHeader crumb="Why Choose Us" title="Why Choose S.K. Group?" subtitle="What our new Shelu and Badlapur–Karjat Road projects offer." Art={RingsArt} />
      <section className="bg-white py-14 sm:py-28">
        <div className="container-x space-y-5 sm:space-y-6">
          {whyChoose.map((w, i) => {
            const flip = i % 2 === 1;
            return (
              <motion.div key={w.title} initial={{ opacity: 0, x: flip ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`group grid items-center overflow-hidden rounded-3xl border border-gold/30 shadow-card md:grid-cols-[0.45fr_1fr] ${flip ? 'md:grid-cols-[1fr_0.45fr]' : ''}`}>
                <div className={`relative grid place-items-center bg-navy py-8 text-gold md:py-16 ${flip ? 'md:order-2' : ''}`}>
                  <span className="absolute h-28 w-28 rounded-full border border-dashed border-gold/40 transition duration-700 group-hover:rotate-90 group-hover:scale-110 md:h-40 md:w-40" />
                  <Icon name={w.icon} size={46} strokeWidth={1.3} className="relative" />
                </div>
                <div className={`bg-ivory p-6 sm:p-12 ${flip ? 'md:order-1' : ''}`}>
                  <h2 className="text-2xl font-bold text-navy sm:text-4xl">{w.title}</h2>
                  <div className="my-3 h-0.5 w-12 bg-gold-gradient transition-all duration-500 group-hover:w-24 sm:my-4" />
                  <p className="max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">{w.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
      <Gallery />
      <CtaBand />
    </>
  );
}
