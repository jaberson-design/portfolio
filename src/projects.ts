export type ProjectImage = [file: string, alt: string];

interface ProjectCard {
  slug: string;
  name: string;
  cover: string;
  subtitle: string;
  title: string;
  tags: string[];
}

export interface CaseStudy extends ProjectCard {
  type: 'Case Study';
  intro: string[];
  challenges: string[];
  solutions: string[];
  artwork: [ProjectImage, ...ProjectImage[]];
  sections?: { title: string; copy: string; artwork: ProjectImage[] }[];
}

export interface GalleryProject extends ProjectCard {
  type: 'Project';
  slides: ProjectImage[];
}

export type Project = CaseStudy | GalleryProject;

export const projects: Project[] = [
  {
    slug: 'muvi-cms',
    name: 'Muvi CMS',
    cover: 'cover-cms',
    subtitle: 'Powering Smarter Streaming Operations',
    type: 'Case Study',
    title: 'Transforming the Muvi CMS Experience',
    tags: ['SaaS', 'Dashboard', 'UI/UX'],
    intro: [
      'Redesigned the Muvi CMS to bring all Muvi products into a single, unified platform. The project introduced AI-powered tools, a modern dark theme, and a refreshed design system that improved usability, simplified complex workflows, and created a more consistent experience. Every enhancement was designed to help users manage content more efficiently while providing a scalable foundation for future product growth.',
      'Introduced AI-powered capabilities to the Muvi ecosystem, including TrueComply, Suggest IQ, Flow Agents, Video Chat, audio dubbing, metadata generation, and other intelligent automation tools, making streaming workflows faster and more efficient.',
    ],
    challenges: [
      'The CMS needed to handle large volumes of multimedia content while remaining simple and intuitive for users.',
      'Different products had separate workflows, creating inconsistencies and increasing operational complexity.',
      'Users spend long hours working in the CMS, requiring a more comfortable and accessible experience.',
      'Introducing a major redesign without disturbing existing user workflows was a key challenge.',
      'Ensuring the redesigned CMS was intuitive and easy to use.',
    ],
    solutions: [
      'Simplified workflows, improved information architecture, and redesigned key interfaces to make content management faster and easier.',
      'Designed a centralised CMS with a unified design system and consistent workflows, enabling users to manage all Muvi products from a single platform.',
      'Introduced a dark theme by expanding the design system with refreshed components and design tokens, improving accessibility and reducing eye strain during extended use.',
      'Retained familiar interaction patterns while modernising the UI, introducing AI features, and adding a dark theme to create a smoother transition for existing users.',
      'Performed usability testing, analysed user feedback, and continuously improved the experience through iterative design updates.',
    ],
    artwork: [
      ['cms-1', 'Muvi CMS redesigned media library'],
      ['cms-2', 'Content editing workspace with video preview and metadata'],
      ['cms-3', 'Media library in list view'],
      ['cms-4', 'Muvi design system and light and dark CMS interfaces'],
    ],
  },
  {
    slug: 'muvi-website',
    name: 'Muvi Website',
    cover: 'cover-website',
    subtitle: 'Rebranding Muvi Website',
    type: 'Case Study',
    title: 'Redefining the Future of Video Streaming',
    tags: ['Brand', 'Website', 'Streaming'],
    intro: [
      'Reimagined muvi.com with a modern design language, focusing on improving usability, simplifying navigation, and making complex product information easier to understand. The project included designing marketing landing pages, AI demo center, community, help center, and lead generation forms, ensuring every touchpoint guided users toward meaningful actions.',
      'A major focus was on creating a modern visual system across the website, with reusable components, clear content hierarchy, and responsive layouts. By simplifying user journeys and strengthening the overall brand experience, the redesign made it easier for a global audience to discover Muvi’s products.',
    ],
    challenges: [
      'The website had grown significantly over time, making navigation and product discovery difficult.',
      'The existing design system didn’t support a cohesive dark theme experience.',
      'Inconsistent layouts, UI components, dull colours, and limited interactions made the website feel outdated and fragmented.',
      'Preserving SEO rankings while restructuring content and page layouts was a key challenge.',
    ],
    solutions: [
      'Simplified the information architecture and redesigned the navigation for a smoother user journey.',
      'Expanded the existing design system with dark theme components and design tokens to support both light and dark themes consistently.',
      'Introduced a modern design language with reusable components, refreshed colours, engaging interactions, and standardised layouts.',
      'Followed SEO best practices by maintaining page hierarchy, optimising content structure, and improving internal linking.',
    ],
    artwork: [
      ['website-1', 'Redesigned Muvi homepage'],
      ['website-2', 'Muvi marketing pages on mobile in dark mode'],
      ['website-3', 'Muvi product and support pages on mobile in light mode'],
    ],
    sections: [
      {
        title: 'Logo redesign',
        copy: 'The refreshed logo keeps the brand symbol with new bold text and vibrant colour for better clarity and scalability. We refined the composition, improved proportions, and introduced subtle visual accents that make the logo feel clean, bold, and more modern.',
        artwork: [['website-4', 'Before and after comparison of the Muvi logo']],
      },
      {
        title: 'Design System',
        copy: 'Evolved the existing design system with refreshed components, dark theme components, and design tokens for both light and dark modes. This provided a scalable foundation that improved consistency, accelerated design workflows, and simplified developer handoffs.',
        artwork: [
          ['website-5', 'Typography, buttons, and controls in the Muvi design system'],
          ['website-6', 'Light and dark variants of Muvi website components'],
        ],
      },
    ],
  },
  {
    slug: 'phoenix',
    name: 'Phoenix',
    cover: 'cover-phoenix',
    subtitle: 'A Unified Streaming experience',
    type: 'Project',
    title: 'Designing a Unified Video & Audio Streaming Experience Across TV, Mobile & Web',
    tags: ['OTT Apps', 'UI/UX'],
    slides: [
      ['phoenix-1', 'Phoenix. Streaming without boundaries across smart TV, smartphone, and laptop.'],
      ['phoenix-2', 'Phoenix television guide, title details, and search screens'],
      ['phoenix-3', 'Phoenix streaming library and show details'],
      ['phoenix-4', 'Phoenix mobile streaming, search, and playback screens'],
      ['phoenix-5', 'Phoenix television and web content discovery screens'],
      ['phoenix-6', 'Phoenix desktop layouts for streaming and recommendations'],
    ],
  },
  {
    slug: 'rapid-info',
    name: 'Rapid Info',
    cover: 'cover-rapid',
    subtitle: 'A Modern Identity for Rapid Info Tech',
    type: 'Project',
    title: 'From Logo to Brand Guidelines: Building the Rapid Info Tech & Security Systems Brand',
    tags: ['Brand', 'Marketing'],
    slides: [
      ['rapid-1', 'Building trust through technology'],
      ['rapid-2', 'Rapid Info logo on light and dark backgrounds'],
      ['rapid-3', 'Onest typeface and Rapid Info brand copy'],
      ['rapid-4', 'Rapid Info brand colour palette'],
      ['rapid-5', 'Rapid Info branded business cards'],
      ['rapid-6', 'Rapid Info printed and digital brand applications'],
    ],
  },
];

export const homeTitle = 'Jaberson — Product Designer';
export const homeDescription = 'Selected work by Jaberson, product designer focused on SaaS and streaming experiences.';
export const projectPath = (project: Project) => `/projects/${project.slug}/`;
export const projectTitle = (project: Project) => `${project.name} — Jaberson`;
