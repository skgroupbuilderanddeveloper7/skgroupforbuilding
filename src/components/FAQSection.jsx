import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, Plus } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { faqs } from '../data/faqData.js';
import { company } from '../data/projectData.js';
import { telLink, waLink } from '../lib/utils.js';

export default function FAQSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[1.5fr_0.7fr]">
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div key={f.q} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: Math.min(i, 4) * 0.05 }}
                className={`overflow-hidden rounded-2xl border transition-colors ${isOpen ? 'border-gold bg-ivory shadow-card' : 'border-gold/25 bg-white'}`}>
                <h3>
                  <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-sans text-base font-semibold text-navy hover:text-gold-dark">
                    {f.q}
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${isOpen ? 'bg-gold text-navy' : 'bg-navy text-gold'}`}><Plus size={18} /></motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="px-6 pb-5 leading-relaxed text-ink/75">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl bg-navy p-7 text-white shadow-card">
            <h3 className="text-3xl font-bold">Still have a question?</h3>
            <p className="mt-2 text-sm text-white/70">Ask the S.K. Group team directly about plots, pricing and site visits.</p>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn mt-6 w-full bg-[#1FA855] text-white hover:brightness-110"><FaWhatsapp size={18} /> WhatsApp</a>
            <a href={telLink} className="btn btn-gold mt-3 w-full"><Phone size={18} /> {company.phoneDisplay}</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
