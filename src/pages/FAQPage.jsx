import PageHeader from '../components/PageHeader.jsx';
import FAQSection from '../components/FAQSection.jsx';
import { QuestionArt } from '../components/art.jsx';
import usePageMeta from '../lib/usePageMeta.js';

export default function FAQPage() {
  usePageMeta('Frequently Asked Questions', 'Answers about the S.K. Group projects in Shelu and on Badlapur–Karjat Road: location, land area, plot sizes, price per sq. ft. and how to enquire.');
  return (
    <>
      <PageHeader crumb="FAQ" title="Frequently Asked Questions" subtitle="Quick answers about the project, plots and pricing." Art={QuestionArt} />
      <FAQSection />
    </>
  );
}
