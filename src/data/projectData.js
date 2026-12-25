// Single source of truth for company + project facts. Only details supplied by S.K. Group.
export const company = {
  name: 'S.K. Group Builders & Developers',
  officialName: 'S.K. GROUP BUILDERS & DEVELOPERS',
  shortName: 'S.K. Group',
  tagline: 'Building Better Spaces for a Better Tomorrow',
  phoneDisplay: '+91 8400616462',
  phoneTel: '+918400616462',
  whatsapp: '918400616462',
  email: 'skgroupneral2024@gmail.com',
  location: 'Shelu & Badlapur–Karjat Road, Maharashtra',
  defaultWhatsAppMessage:
    'Hello S.K. Group, I am interested in your new plot projects at Shelu and Badlapur–Karjat Road. Please share more details about the projects, available plot sizes, pricing and site visit.',
};

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/plots', label: 'Plots' },
  { to: '/location', label: 'Location' },
  { to: '/why-choose-us', label: 'Why Choose Us' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact Us' },
];

export const marqueeItems = [
  'New Project – Shelu', 'New Project – Badlapur–Karjat Road', 'Residential Plots', 'Commercial Plots (Shops)',
  'Just Beside Shelu Railway Station', 'Land Development', 'Property Investment',
];

export const projects = [
  {
    id: 'shelu',
    short: 'Shelu',
    name: 'New Project – Shelu',
    location: 'Just Beside Shelu Railway Station, Shelu, Maharashtra',
    mapQuery: 'Shelu Railway Station, Shelu, Maharashtra',
    totalArea: '13 Guntha',
    startingSize: '500 Sq. Ft.',
    type: 'Residential',
    plotOptions: '1 Guntha, 2 Guntha and other sizes',
    mapLink: null,
    mapEmbed: null,
    pricing: [{ label: 'Residential Plots', price: '₹850', unit: 'per Sq. Ft.' }],
    advantage: 'Shelu Railway Station – Just Beside the Project',
    highlights: [],
    image: 'plotGreen',
  },
  {
    id: 'badlapur',
    short: 'Badlapur–Karjat Road',
    name: 'New Project – Badlapur–Karjat Road',
    location: 'Badlapur–Karjat Road',
    mapQuery: 'Badlapur Karjat Road, Maharashtra',
    // Exact pin supplied by S.K. Group (Google Maps share link)
    mapLink: 'https://maps.app.goo.gl/eCL3uZW6sHejojpc7',
    mapEmbed: 'https://www.google.com/maps?q=19.0876141,73.3069969&z=16&output=embed',
    totalArea: '27 Guntha',
    startingSize: '500 Sq. Ft.',
    type: 'Residential & Commercial Plots',
    plotOptions: null,
    pricing: [
      { label: 'Commercial Plots (Shops)', price: '₹1,600', unit: 'per Sq. Ft.' },
      { label: 'Residential Plots (For Home)', price: '₹1,150', unit: 'per Sq. Ft.' },
    ],
    advantage: null,
    highlights: [
      'Residential and Commercial Investment Opportunities',
      'Multiple Plot Size Options',
      'Suitable for Shop and Home Development',
    ],
    image: 'roadFrontage2',
  },
];
export const getProject = (id) => projects.find((p) => p.id === id);

// Hero slides (one per project)
export const heroSlides = [
  {
    projectId: 'shelu',
    lines: ['Your Dream Property', 'Starts Here'],
    sub: 'Premium Residential Plots in Shelu, Maharashtra',
    text: 'Discover the new S.K. Group Builders & Developers project, just beside Shelu Railway Station. Secure your future with residential plots in Shelu.',
    bg: 'heroWide', bgPos: '58% 62%', word: 'SHELU', badge: 'NEW PROJECT • SHELU • RESIDENTIAL • ',
    stats: [
      { icon: 'layers', value: '13 Guntha', label: 'Total Land Area' },
      { icon: 'ruler', value: '500 Sq. Ft.', label: 'Plot Sizes Starting From' },
      { icon: 'building', value: 'Residential', label: 'Property Type' },
      { icon: 'tag', value: '₹850', label: 'Price per Sq. Ft.' },
    ],
  },
  {
    projectId: 'badlapur',
    lines: ['Build Your Home', 'Or Your Business'],
    sub: 'Residential & Commercial Plots on Badlapur–Karjat Road',
    text: 'The new S.K. Group Builders & Developers project on Badlapur–Karjat Road offers plots suitable for shop and home development, in multiple plot sizes.',
    bg: 'heroWide2', bgPos: '42% 62%', word: 'KARJAT', badge: 'NEW PROJECT • BADLAPUR–KARJAT ROAD • ',
    stats: [
      { icon: 'layers', value: '27 Guntha', label: 'Total Land Area' },
      { icon: 'ruler', value: '500 Sq. Ft.', label: 'Plot Sizes Starting From' },
      { icon: 'building', value: 'Residential & Commercial', label: 'Property Type' },
      { icon: 'tag', value: '₹1,150 – ₹1,600', label: 'Price per Sq. Ft.' },
    ],
  },
];

// Every plot type shares only supplied facts. No plot numbers, dimensions or invented prices.
export const plots = [
  // Shelu
  { id: 'shelu-residential', project: 'shelu', title: 'Residential Plots', badge: 'Residential', image: 'plotGreen', pos: '50% 60%',
    price: '₹850', size: 'Starting from 500 Sq. Ft.', tagline: 'Open land for building a home, just beside Shelu Railway Station.' },
  { id: 'shelu-500', project: 'shelu', title: '500 Sq. Ft. Plots', badge: 'Residential', image: 'plotMarkers', pos: '40% 60%',
    price: '₹850', size: '500 Sq. Ft. onwards', tagline: 'The smallest plot size, an accessible way to start investing.' },
  { id: 'shelu-1g', project: 'shelu', title: '1 Guntha Plots', badge: 'Residential', image: 'heroLand', pos: '50% 70%',
    price: '₹850', size: '1 Guntha', tagline: 'A mid-size plot option for your home.' },
  { id: 'shelu-2g', project: 'shelu', title: '2 Guntha Plots', badge: 'Residential', image: 'plotCorner', pos: '50% 50%',
    price: '₹850', size: '2 Guntha', tagline: 'A larger plot option with more room to plan.' },
  { id: 'shelu-other', project: 'shelu', title: 'Other Plot Sizes', badge: 'Residential', image: 'plotTrees', pos: '50% 50%',
    price: '₹850', size: 'Other sizes available', tagline: 'Need a different size? Ask the team what can be arranged.' },
  // Badlapur–Karjat Road
  { id: 'bk-commercial', project: 'badlapur', title: 'Commercial Plots (Shops)', badge: 'Commercial', image: 'roadFrontage2', pos: '50% 50%',
    price: '₹1,600', size: 'Starting from 500 Sq. Ft.', tagline: 'Plots suitable for shop development.' },
  { id: 'bk-residential', project: 'badlapur', title: 'Residential Plots (For Home)', badge: 'Residential', image: 'plotGreen2', pos: '50% 60%',
    price: '₹1,150', size: 'Starting from 500 Sq. Ft.', tagline: 'Plots suitable for home development.' },
  { id: 'bk-sizes', project: 'badlapur', title: 'Multiple Plot Sizes', badge: 'Residential & Commercial', image: 'plotMarkers2', pos: '60% 60%',
    price: '₹1,150 – ₹1,600', size: 'Starting from 500 Sq. Ft.', tagline: 'Several plot size options for both homes and shops.' },
];

export const stats = [
  { value: 13, label: 'Guntha', caption: 'Shelu Project Land Area', icon: 'layers' },
  { value: 27, label: 'Guntha', caption: 'Badlapur–Karjat Road Land Area', icon: 'layers' },
  { value: 500, suffix: '+', label: 'Sq. Ft.', caption: 'Starting Plot Size', icon: 'ruler' },
  { value: 850, prefix: '₹', label: 'Per Sq. Ft.', caption: 'Starting Price (Shelu)', icon: 'tag' },
];

export const whyChoose = [
  { icon: 'split', title: 'Residential & Commercial Options', text: 'Residential plots in Shelu, and both residential and commercial plots on Badlapur–Karjat Road.' },
  { icon: 'ruler', title: 'Multiple Plot Sizes', text: 'Plots start from 500 sq. ft., with 1 Guntha, 2 Guntha and other sizes.' },
  { icon: 'train', title: 'Beside Shelu Railway Station', text: 'The Shelu project is just beside Shelu Railway Station.' },
  { icon: 'tag', title: 'Clear Advertised Pricing', text: '₹850 per sq. ft. in Shelu; ₹1,150 (residential) and ₹1,600 (commercial) on Badlapur–Karjat Road.' },
  { icon: 'building', title: 'Shop & Home Development', text: 'Badlapur–Karjat Road plots are suitable for shop and home development.' },
  { icon: 'land', title: 'Land Development Expertise', text: 'Developed by a team that works in land and property development.' },
];
