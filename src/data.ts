import { Project, ExperienceItem, SkillCategory } from './types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'aura-dashboard',
    title: 'Aura Dashboard',
    headline: 'High-Performance 3D Analytics & Spatial Mapping Platform',
    description: 'A high-performance analytics dashboard featuring real-time data visualization and 3D geospatial mapping. Built for enterprise-scale data processing with millisecond latency.',
    detailedDescription: 'Designed and engineered an enterprise-grade analytics dashboard that aggregates millions of data points per second. Implemented custom 3D globe models with Three.js/WebGL to map global geospatial coordinates, paired with high-frequency WebSocket streams for live telemetry. Sub-millisecond chart re-renders are powered by highly optimized lightweight canvas rendering algorithms.',
    tags: ['React', 'Three.js', 'Tailwind'],
    features: [
      'Sub-millisecond chart re-renders with lightweight HTML5 canvas rendering.',
      'Interactive WebGL 3D globe supporting zoom, rotate, and live particle connection traces.',
      'Fully customizable grid layout with drag-and-drop widget resizing and state saving.',
      'Optimized memory usage with requestAnimationFrame and strict debounce/throttle logic.',
      'Deep state logging and diagnostic analytics for remote system maintenance.'
    ],
    category: 'React',
    iconName: 'dashboard'
  },
  {
    id: 'luxe-commerce',
    title: 'Luxe Commerce',
    headline: 'Headless E-Commerce Architecture with Premium Transitions',
    description: 'A headless e-commerce experience for luxury brands. Features fluid page transitions, complex variant management, and optimized checkout flow.',
    detailedDescription: 'An ultra-premium headless e-commerce application tailored for high-end fashion and lifestyle brands. Built using next-generation static page generation (ISR) to secure top-tier SEO performance and sub-second loading states across tens of thousands of luxury items. Features extensive micro-interactions, rich product customizer panels, and fully customized Stripe checkout pipelines.',
    tags: ['Next.js', 'Stripe', 'Framer Motion'],
    features: [
      'Full Stripe SDK integration with custom-styled elements and serverless payment webhooks.',
      'Fluid page transitions, physics-based springs, and drag-to-dismiss panels.',
      'Complex multi-dimensional product variant selection and live inventory validation.',
      'Interactive shopping cart engine with state caching and automatic offline fallback.',
      'Perfect accessibility (WCAG AA compliant) with robust screen-reader support.'
    ],
    category: 'Next.js',
    iconName: 'shopping_cart'
  },
  {
    id: 'nexus-collaboration',
    title: 'Nexus Collaboration',
    headline: 'Real-time Collaborative Whiteboard & Video Space',
    description: 'Real-time collaborative workspace platform with integrated video conferencing and rich-text editing capabilities.',
    detailedDescription: 'A comprehensive team collaboration hub uniting rich-text document editing, synchronized vector drawing canvasses, and peer-to-peer audio/video streaming. Designed to maximize operational speed, minimize sync overhead, and offer a unified developer-centric interface for distributed teams.',
    tags: ['TypeScript', 'WebRTC', 'Socket.io'],
    features: [
      'Multi-user concurrent whiteboard supporting low-latency freehand vector drawing and shape manipulation.',
      'Conflict-Free Replicated Data Types (CRDTs) to guarantee zero editor divergence across slow networks.',
      'Mesh WebRTC network topology with automated SFU failover structures for clean media streaming.',
      'Granular live user presence cursors, customizable highlight colors, and interactive chat loops.',
      'Custom workspace snapshots and one-click PDF/SVG exports.'
    ],
    category: 'TypeScript',
    iconName: 'group_work'
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'senior-fe',
    period: '2023 - Present',
    role: 'Senior Frontend Engineer',
    company: 'TechNova Solutions',
    description: 'Leading the architecture and development of core product interfaces. Mentoring junior developers and establishing technical standards.',
    highlights: [
      'Boosted Core Web Vitals score by 35% across the enterprise platform through visual regressions, lazy loading, and optimized bundle budgets.',
      'Spearheaded the complete migration of multiple legacy micro-frontends into a consolidated design system built using Tailwind CSS and React.',
      'Designed a custom state-management module that reduced local memory overhead by 50%.'
    ],
    type: 'work'
  },
  {
    id: 'fe-dev',
    period: '2021 - 2023',
    role: 'Frontend Developer',
    company: 'Creative Digital',
    description: 'Developed responsive web applications for international clients. Improved overall application performance by 40%.',
    highlights: [
      'Partnered closely with creative designers to build pixel-perfect micro-interactions using Framer Motion and custom CSS cubic-beziers.',
      'Engineered offline-first persistence engines allowing remote sales teams to catalog customer assets without cellular connection.',
      'Authored comprehensive end-to-end and unit testing suites raising code coverage from 45% to 88%.'
    ],
    type: 'work'
  },
  {
    id: 'btech',
    period: '2017 - 2021',
    role: 'B.Tech Computer Science & Engineering',
    company: 'University of Engineering',
    description: 'Graduated with honors. Specialized in human-computer interaction, database architectures, and advanced web technologies.',
    highlights: [
      'Awarded Top Academic Performer for a research project on high-performance reactive web interfaces.',
      'Acquired deep knowledge of fundamental data structures, compiler design, networks, and advanced math modeling.'
    ],
    type: 'education'
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    iconName: 'language',
    summary: 'Building fast, highly interactive interface architectures.',
    skills: ['React', 'Vue', 'Next.js', 'Vite', 'HTML5/Web Components'],
    detailedProficiency: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'Vue', level: 80 },
      { name: 'Vite & Bundlers', level: 85 }
    ]
  },
  {
    id: 'styling',
    title: 'Styling',
    iconName: 'css',
    summary: 'Pixel-perfect UI styling and responsive layouts.',
    skills: ['Tailwind CSS', 'SCSS', 'CSS-in-JS', 'Responsive Layouts'],
    detailedProficiency: [
      { name: 'Tailwind CSS', level: 98 },
      { name: 'SCSS & Sass', level: 90 },
      { name: 'CSS-in-JS', level: 85 },
      { name: 'Layout Precision', level: 95 }
    ]
  },
  {
    id: 'languages',
    title: 'Languages',
    iconName: 'javascript',
    summary: 'Statically typed development and computer science core.',
    skills: ['TypeScript', 'JavaScript', 'C++', 'SQL', 'HTML5/CSS3'],
    detailedProficiency: [
      { name: 'TypeScript', level: 92 },
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'C++', level: 75 },
      { name: 'SQL', level: 80 }
    ]
  },
  {
    id: 'architecture',
    title: 'Architecture',
    iconName: 'architecture',
    summary: 'Robust state patterns, API integration, and workflows.',
    skills: ['Redux Toolkit', 'GraphQL', 'REST', 'Micro-Frontends', 'Git Workflows'],
    detailedProficiency: [
      { name: 'Redux / State', level: 90 },
      { name: 'GraphQL & REST APIs', level: 88 },
      { name: 'Git & Workflows', level: 95 },
      { name: 'CI/CD & Deploy', level: 80 }
    ]
  }
];
