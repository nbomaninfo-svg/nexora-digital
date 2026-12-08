export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export const TARGET_MARKETS = [
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
] as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: "Understand the customer's business.",
    detail:
      'We review your business model, target audience, core services, and goals to establish what your website needs to accomplish.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Prepare the website structure and design.',
    detail:
      'We map out page hierarchy, navigation, content flow, and visual direction before writing production code.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Develop a responsive website.',
    detail:
      'We build your site with clean front-end architecture, mobile-first layouts, SEO fundamentals, and clear inquiry flows.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Test and publish the finished website.',
    detail:
      'We verify links, forms, and responsiveness across devices, then publish your website ready for customers.',
  },
];

export const WHY_CHOOSE_ITEMS: AdvantageItem[] = [
  {
    id: 'modern-design',
    title: 'Modern Design',
    description:
      'Clean typography, balanced white space, and structured visual hierarchy tailored to make your business look credible online.',
  },
  {
    id: 'mobile-first',
    title: 'Mobile-First Development',
    description:
      'Every section, menu, and form is designed for comfortable reading and tapping on smartphones before scaling to desktop screens.',
  },
  {
    id: 'clear-communication',
    title: 'Clear Communication',
    description:
      'Direct updates in plain language at each stage—from discovery and layout review through launch—without unnecessary jargon.',
  },
  {
    id: 'business-structure',
    title: 'Business-Focused Structure',
    description:
      'Pages are organized around visitor questions and clear calls to action so prospects can quickly understand your offer and contact you.',
  },
  {
    id: 'affordable-solutions',
    title: 'Affordable Solutions',
    description:
      'Practical, right-sized website packages scoped to what small businesses and startups actually need without bloated overhead.',
  },
  {
    id: 'international-support',
    title: 'International Customer Support',
    description:
      'Dedicated remote collaboration built to serve clients smoothly across the United States, United Kingdom, Canada, and Australia.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-development',
    topic: 'Website Development',
    question: 'What is included in a typical website development project?',
    answer:
      'Every project is tailored to your scope and generally covers responsive page design, mobile-first front-end development, clean navigation, on-page SEO fundamentals (page titles, meta descriptions, and heading structure), and inquiry or quote form integration.',
  },
  {
    id: 'faq-pricing',
    topic: 'Pricing Estimates',
    question: 'How is project pricing estimated?',
    answer:
      'We provide a custom estimate after understanding your requirements rather than applying rigid flat packages. Cost depends on the type of website, number of pages, custom functionality (such as product catalogues or e-commerce), and whether existing content is ready.',
  },
  {
    id: 'faq-timelines',
    topic: 'Delivery Timelines',
    question: 'How long does it take to design and build a website?',
    answer:
      'Timelines vary based on project scope, complexity, and feedback turnaround. After our initial discovery review, we share an estimated milestone schedule for planning, development, and testing before work begins.',
  },
  {
    id: 'faq-revisions',
    topic: 'Revisions',
    question: 'Can we request changes and revisions during the build?',
    answer:
      'Yes. We include structured review checkpoints during the planning and development phases so you can request adjustments to layout, copy placement, and visual details before the site goes live.',
  },
  {
    id: 'faq-mobile',
    topic: 'Mobile Compatibility',
    question: 'Will my website work properly on mobile phones and tablets?',
    answer:
      'Yes. All NEXORA DIGITAL websites are built with mobile responsiveness as a baseline—testing navigation menus, typography scaling, spacing, and contact forms across mobile, tablet, and desktop viewports.',
  },
  {
    id: 'faq-hosting',
    topic: 'Hosting & Domain',
    question: 'Do I need to arrange my own domain name and website hosting?',
    answer:
      'We recommend registering your domain and hosting under your own account so you retain full ownership. If you are unsure where to start, we guide you through selecting reliable options and connecting your finished website.',
  },
  {
    id: 'faq-maintenance',
    topic: 'Maintenance',
    question: 'Do you offer ongoing website maintenance after launch?',
    answer:
      'Yes. Through our Website Maintenance service, we can assist with ongoing text and image updates, adding new sections or pages, routine link and layout checks, and technical adjustments as your business grows.',
  },
];
