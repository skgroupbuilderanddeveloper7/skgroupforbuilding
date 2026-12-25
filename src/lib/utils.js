import { company } from '../data/projectData.js';

export const waLink = (message = company.defaultWhatsAppMessage) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;

export const telLink = `tel:${company.phoneTel}`;
export const mailLink = (subject = 'Enquiry about residential plots in Shelu', body = '') =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// Accepts 9876543210, +91 98765 43210, 91-9876543210, 09876543210
export const isValidIndianMobile = (value) =>
  /^(?:\+?91|0)?[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ''));

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
