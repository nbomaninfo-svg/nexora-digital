export interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  classification: string;
  description: string;
  highlights: string[];
  liveDemoUrl: string;
  isConcept: boolean;
  inquiryServiceTitle: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'brightnest-cleaning-co',
    name: 'BrightNest Cleaning Co.',
    category: 'Cleaning Business Website',
    classification: 'Concept Project / Fictional Business Demo',
    description:
      'A responsive website concept for a fictional cleaning business, featuring home cleaning, deep cleaning, office cleaning, service information and a quote request form.',
    highlights: [
      'Home, Deep & Office Cleaning Services',
      'Clear Service Information Architecture',
      'Interactive Quote Request Form',
      'Responsive Desktop & Mobile Layout',
    ],
    liveDemoUrl: 'https://dawn-credit-004d.nbomaninfo.workers.dev',
    isConcept: true,
    inquiryServiceTitle: 'Professional Business Websites',
  },
];
