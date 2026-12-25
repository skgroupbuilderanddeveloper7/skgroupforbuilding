import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <>
      {/* Page-change curtain: navy panel with a gold edge that lifts away */}
      <motion.div key={pathname} aria-hidden="true"
        initial={{ scaleY: 1 }} animate={{ scaleY: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
        style={{ originY: 0 }}
        className="pointer-events-none fixed inset-0 z-[80] border-b-4 border-gold bg-navy" />
      <Navbar />
      <main key={pathname}><Outlet /></main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
