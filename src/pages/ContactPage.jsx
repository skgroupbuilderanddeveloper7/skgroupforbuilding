import PageHeader from '../components/PageHeader.jsx';
import ContactSection from '../components/ContactSection.jsx';
import { WaveArt } from '../components/art.jsx';
import usePageMeta from '../lib/usePageMeta.js';

export default function ContactPage() {
  usePageMeta('Contact Us', 'Contact S.K. Group Builders & Developers by phone, WhatsApp or email to enquire about plots in Shelu and on Badlapur–Karjat Road.');
  return (
    <>
      <PageHeader crumb="Contact Us" title="Contact Us" subtitle="Talk to us about plot sizes, current pricing and site visits." Art={WaveArt} />
      <ContactSection />
    </>
  );
}
