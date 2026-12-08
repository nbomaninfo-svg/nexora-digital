export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  focus: string;
  featured?: boolean;
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'professional-business-websites',
    index: '01',
    title: 'Professional Business Websites',
    summary:
      'Custom multi-page company websites structured to present your services clearly, build trust with prospective customers, and drive direct inquiries.',
    focus: 'Clear information architecture, service pages, and lead capture',
    featured: true,
  },
  {
    id: 'landing-page-design',
    index: '02',
    title: 'Landing Page Design',
    summary:
      'Focused single-page websites engineered around one clear offer, concise messaging, and friction-free inquiry or booking forms.',
    focus: 'Campaign pages, service launches, and lead generation',
  },
  {
    id: 'product-catalogue-websites',
    index: '03',
    title: 'Product Catalogue Websites',
    summary:
      'Organized digital catalogues that let customers browse product categories, review specifications, and submit quote requests without checkout complexity.',
    focus: 'Category filtering, specification sheets, and quote inquiries',
  },
  {
    id: 'ecommerce-website-design',
    index: '04',
    title: 'E-commerce Website Design',
    summary:
      'Online storefronts with clean product presentation, intuitive cart flows, and mobile-friendly checkout experiences built for small businesses.',
    focus: 'Storefront layout, product merchandising, and checkout clarity',
  },
  {
    id: 'website-redesign',
    index: '05',
    title: 'Website Redesign',
    summary:
      'Modernizing outdated or cluttered websites with sharper visual hierarchy, faster page loading, and clearer paths for visitors to get in touch.',
    focus: 'Visual refresh, structural cleanup, and mobile usability fixes',
  },
  {
    id: 'mobile-responsive-development',
    index: '06',
    title: 'Mobile Responsive Website Development',
    summary:
      'Front-end engineering built mobile-first so layouts, typography, navigation, and forms work smoothly on phones, tablets, and desktops.',
    focus: 'Cross-viewport layouts, touch-friendly controls, and clean code',
  },
  {
    id: 'website-maintenance',
    index: '07',
    title: 'Website Maintenance',
    summary:
      'Ongoing content updates, layout adjustments, broken-link checks, and technical upkeep to keep your published site dependable over time.',
    focus: 'Content edits, routine checks, and responsive support',
  },
];
