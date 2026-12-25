import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { company, getProject } from '../data/projectData.js';
import { isValidEmail, isValidIndianMobile, mailLink, telLink, waLink } from '../lib/utils.js';

const initial = { name: '', phone: '', email: '', interest: '', size: '', message: '' };
const sizes = ['500 Sq. Ft.', '1 Guntha', '2 Guntha', 'Other / Customised size'];

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!v.phone.trim()) e.phone = 'Enter your mobile number.';
  else if (!isValidIndianMobile(v.phone)) e.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (v.email.trim() && !isValidEmail(v.email.trim())) e.email = 'Enter a valid email address.';
  if (!v.interest) e.interest = 'Select a plot type.';
  if (!v.size) e.size = 'Select a preferred plot size.';
  return e;
}

function Field({ label, error, required, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">{label}{required && <span className="text-gold-dark"> *</span>}</label>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{error}</p>}
    </div>
  );
}

const inputCls = 'w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30';

export default function ContactSection() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => { setValues((v) => ({ ...v, [k]: e.target.value })); if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined })); };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    const details = [
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      values.email.trim() ? `Email: ${values.email.trim()}` : null,
      `Interested in: ${values.interest}`,
      `Preferred plot size: ${values.size}`,
      values.message.trim() ? `Message: ${values.message.trim()}` : null,
    ].filter(Boolean);
    const text = `Hello S.K. Group, I would like to enquire about your new plot projects.\n\n${details.join('\n')}`;
    window.open(waLink(text), '_blank', 'noopener,noreferrer');
    setSent(true);
    setValues(initial);
  };

  const cards = [
    { icon: <Phone size={22} />, label: 'Call us', value: company.phoneDisplay, href: telLink },
    { icon: <FaWhatsapp size={22} />, label: 'WhatsApp', value: company.phoneDisplay, href: waLink(), external: true },
    { icon: <Mail size={22} />, label: 'Email', value: company.email, href: mailLink() },
    { icon: <MapPin size={22} />, label: 'Project locations', value: 'Shelu (beside Shelu Railway Station) & Badlapur–Karjat Road', href: getProject('badlapur').mapLink, external: true },
  ];

  return (
    <section className="bg-ivory py-14 sm:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-navy">{company.officialName}</h2>
          <div className="h-0.5 w-16 bg-gold-gradient" />
          {cards.map((c, i) => (
            <motion.a key={c.label} href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group flex items-center gap-4 rounded-2xl border border-gold/30 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-gold">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy text-gold transition group-hover:bg-forest">{c.icon}</span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-gold-dark">{c.label}</span>
                <span className="block break-all font-semibold text-navy sm:break-words">{c.value}</span>
              </span>
            </motion.a>
          ))}
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={telLink} className="btn btn-gold"><Phone size={18} /> Call Now</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#1FA855] text-white hover:brightness-110"><FaWhatsapp size={18} /> WhatsApp</a>
            <a href={mailLink()} className="btn btn-outline-dark"><Mail size={18} /> Email</a>
          </div>
        </div>

        <motion.form onSubmit={submit} noValidate initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="rounded-2xl border border-gold/30 bg-white p-5 shadow-card sm:p-8">
          <h3 className="text-3xl font-bold text-navy">Send an enquiry</h3>
          <p className="mb-6 mt-1 text-sm text-ink/65">Submitting opens WhatsApp with your details filled in. Fields marked * are required.</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Full Name" required error={errors.name}><input id="name" className={inputCls} value={values.name} onChange={set('name')} autoComplete="name" /></Field>
            <Field id="phone" label="Phone Number" required error={errors.phone}><input id="phone" type="tel" inputMode="tel" placeholder="e.g. 98765 43210" className={inputCls} value={values.phone} onChange={set('phone')} autoComplete="tel" /></Field>
            <Field id="email" label="Email Address" error={errors.email}><input id="email" type="email" className={inputCls} value={values.email} onChange={set('email')} autoComplete="email" /></Field>
            <Field id="interest" label="Interested In" required error={errors.interest}>
              <select id="interest" className={inputCls} value={values.interest} onChange={set('interest')}>
                <option value="">Select project &amp; plot type</option><option>Shelu – Residential Plot</option><option>Badlapur–Karjat Road – Residential Plot (For Home)</option><option>Badlapur–Karjat Road – Commercial Plot (Shop)</option>
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field id="size" label="Preferred Plot Size" required error={errors.size}>
                <select id="size" className={inputCls} value={values.size} onChange={set('size')}>
                  <option value="">Select plot size</option>{sizes.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>
            <div className="sm:col-span-2"><Field id="message" label="Message"><textarea id="message" rows={4} className={inputCls} value={values.message} onChange={set('message')} /></Field></div>
          </div>
          <button type="submit" className="btn btn-gold mt-6 w-full sm:w-auto"><Send size={18} /> Submit Enquiry</button>
          {sent && <p className="mt-4 text-sm font-medium text-forest" role="status">WhatsApp has opened with your enquiry. Press send there to reach S.K. Group.</p>}
        </motion.form>
      </div>
    </section>
  );
}
