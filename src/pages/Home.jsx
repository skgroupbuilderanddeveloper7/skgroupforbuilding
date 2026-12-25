import Hero from '../components/Hero.jsx';
import Marquee from '../components/Marquee.jsx';
import ProjectDetails from '../components/ProjectDetails.jsx';
import PricingShowcase from '../components/PricingShowcase.jsx';
import FeaturedPlots from '../components/FeaturedPlots.jsx';
import ProjectHighlights from '../components/ProjectHighlights.jsx';
import StationTeaser from '../components/StationTeaser.jsx';
import WhyTeaser from '../components/WhyTeaser.jsx';
import TaglineBand from '../components/TaglineBand.jsx';
import CtaBand from '../components/CtaBand.jsx';
import usePageMeta from '../lib/usePageMeta.js';

export default function Home() {
  usePageMeta('Plots in Shelu & Badlapur–Karjat Road', 'Two new S.K. Group plot projects: Shelu (just beside Shelu Railway Station, ₹850/sq. ft.) and Badlapur–Karjat Road (commercial ₹1,600, residential ₹1,150 per sq. ft.). Plots from 500 sq. ft.');
  return (
    <>
      <Hero />
      <Marquee />
      <ProjectDetails />
      <PricingShowcase />
      <FeaturedPlots />
      <ProjectHighlights />
      <StationTeaser />
      <WhyTeaser />
      <TaglineBand />
      <CtaBand />
    </>
  );
}
