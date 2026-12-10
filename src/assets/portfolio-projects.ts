import ethosriskScheduler from 'images/work-portfolio/ethosrisk-scheduler.svg';
import ethosriskMcm from 'images/work-portfolio/ethosrisk-mcm.svg';
// Reserved for future projects (no article pages exist yet):
//   images/work-portfolio/noblr-mobile.svg
//   images/work-portfolio/space-situational-awareness.svg

export interface PortfolioProject {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  slug: string;
  thumbnail?: string;
  categories: string[];
  featured: boolean;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'ethosrisk-investigation-scheduler',
    title: 'Investigation Scheduler',
    company: 'EthosRisk',
    period: '2026',
    description:
      'Redesigning complex scheduling and resource allocation workflows.',
    // TODO: dedicated article does not exist yet; links to the EthosRisk overview.
    slug: '/article/ethos-ux',
    thumbnail: ethosriskScheduler,
    categories: ['Enterprise UX', 'Interactive Prototyping'],
    featured: true,
  },
  {
    id: 'ethosrisk-medical-case-management',
    title: 'Medical Case Management',
    company: 'EthosRisk',
    period: '2025–2026',
    description:
      'Modernizing enterprise medical case management workflows and interfaces.',
    // TODO: dedicated article does not exist yet; links to the EthosRisk overview.
    slug: '/article/ethos-ux',
    thumbnail: ethosriskMcm,
    categories: ['Product Design', 'Enterprise Modernization'],
    featured: true,
  },
  // {
  //   id: 'ethosrisk-enterprise-modernization',
  //   title: 'EthosRisk Enterprise Modernization',
  //   company: 'EthosRisk',
  //   period: '',
  //   description:
  //     'Modernized an enterprise platform for insurance investigations and medical management through workflow redesign, design system development, and a transition to React.',
  //   slug: '/article/ethos-ux',
  //   categories: ['Enterprise UX', 'Design Systems'],
  //   featured: false,
  // },
  {
    id: 'noblr',
    title: 'Noblr',
    company: 'USAA',
    period: '',
    description:
      'A USAA subsidiary offering a pay-for-the-time-you-drive car insurance product, unique to USAA and the industry at the time.',
    slug: '/article/noblr-ux',
    categories: ['Product Design'],
    featured: false,
  },
  {
    id: 'rbfcu-website-redesign',
    title: 'Randolph-Brooks Federal Credit Union',
    company: 'RBFCU',
    period: '',
    description:
      "A full redesign of the credit union's main website and a review of existing pages and their metrics.",
    slug: '/article/rbfcu-ux',
    categories: ['Web Design'],
    featured: false,
  },
  {
    id: 'military-promotions-board',
    title: 'Promotions Board for Military Branch',
    company: 'Military Branch',
    period: '',
    description:
      'Revamped a legacy promotions application, replicating features and adding new requirements from a promotions board, in a SCRUM environment.',
    slug: '/article/military',
    categories: ['UX Process', 'Enterprise UX'],
    featured: false,
  },
];
