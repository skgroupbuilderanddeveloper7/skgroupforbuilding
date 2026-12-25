import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Plots from './pages/Plots.jsx';
import LocationPage from './pages/LocationPage.jsx';
import WhyChooseUsPage from './pages/WhyChooseUsPage.jsx';
import FAQPage from './pages/FAQPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="plots" element={<Plots />} />
        <Route path="location" element={<LocationPage />} />
        <Route path="why-choose-us" element={<WhyChooseUsPage />} />
        <Route path="faq" element={<FAQPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
