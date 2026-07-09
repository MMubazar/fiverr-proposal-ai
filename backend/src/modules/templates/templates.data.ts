export interface ProposalTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  platform: string;
  tone: string;
  skills: string[];
  jobTitle: string;
  jobDescription: string;
  icon: string;
}

export const TEMPLATES: ProposalTemplate[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    category: 'Development',
    description: 'Full-stack or frontend builds, landing pages, and web apps.',
    platform: 'Upwork',
    tone: 'professional',
    skills: ['React', 'Next.js', 'Node.js', 'TypeScript'],
    jobTitle: 'Build a responsive marketing website',
    jobDescription:
      'We need a fast, modern marketing site with a CMS, blog, and contact forms. Must be mobile-first, SEO-friendly and easy for our team to update.',
    icon: 'code',
  },
  {
    id: 'logo-branding',
    title: 'Logo & Branding',
    category: 'Design',
    description: 'Brand identity, logo design, and visual guidelines.',
    platform: 'Fiverr',
    tone: 'enthusiastic',
    skills: ['Logo Design', 'Branding', 'Illustrator', 'Figma'],
    jobTitle: 'Design a modern logo and brand kit',
    jobDescription:
      'Startup looking for a clean, memorable logo plus a basic brand kit (colors, fonts, social avatars). We want something premium and timeless.',
    icon: 'palette',
  },
  {
    id: 'content-writing',
    title: 'Content Writing',
    category: 'Writing',
    description: 'Blog posts, SEO articles, and website copy.',
    platform: 'Upwork',
    tone: 'persuasive',
    skills: ['SEO Writing', 'Copywriting', 'Research'],
    jobTitle: 'Write SEO blog articles for SaaS company',
    jobDescription:
      'Looking for an experienced writer to produce 4 SEO-optimized blog posts per month (~1500 words) targeting our keyword list. Must be original and well-researched.',
    icon: 'pen',
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    category: 'Video',
    description: 'YouTube edits, reels, and promotional videos.',
    platform: 'Fiverr',
    tone: 'friendly',
    skills: ['Premiere Pro', 'After Effects', 'Motion Graphics'],
    jobTitle: 'Edit short-form videos for social media',
    jobDescription:
      'Need a reliable editor for weekly YouTube Shorts and Instagram Reels — punchy cuts, captions, light motion graphics, and a consistent style.',
    icon: 'video',
  },
  {
    id: 'mobile-app',
    title: 'Mobile App',
    category: 'Development',
    description: 'iOS / Android apps and cross-platform builds.',
    platform: 'Upwork',
    tone: 'professional',
    skills: ['React Native', 'Flutter', 'API Integration'],
    jobTitle: 'Develop a cross-platform mobile app MVP',
    jobDescription:
      'We have Figma designs ready and need an MVP built for iOS and Android with auth, a feed, and push notifications. Clean code and good docs required.',
    icon: 'smartphone',
  },
  {
    id: 'virtual-assistant',
    title: 'Virtual Assistant',
    category: 'Admin',
    description: 'Admin support, data entry, and inbox management.',
    platform: 'Fiverr',
    tone: 'friendly',
    skills: ['Data Entry', 'Calendar Management', 'Customer Support'],
    jobTitle: 'Part-time virtual assistant for busy founder',
    jobDescription:
      'Looking for a detail-oriented VA to manage my inbox, schedule meetings, and handle light research. Reliability and clear communication are a must.',
    icon: 'headset',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Marketing',
    description: 'Paid ads, social strategy, and growth campaigns.',
    platform: 'Upwork',
    tone: 'persuasive',
    skills: ['Meta Ads', 'Google Ads', 'Analytics', 'Strategy'],
    jobTitle: 'Run and optimize paid ad campaigns',
    jobDescription:
      'E-commerce brand needs a marketer to manage Meta and Google ads, improve ROAS, and report weekly. Experience scaling DTC brands preferred.',
    icon: 'megaphone',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'Design',
    description: 'Product design, wireframes, and design systems.',
    platform: 'Upwork',
    tone: 'professional',
    skills: ['Figma', 'Prototyping', 'Design Systems', 'User Research'],
    jobTitle: 'Design a clean SaaS dashboard UI',
    jobDescription:
      'We need a modern, intuitive dashboard design with a reusable component library. Strong portfolio of B2B SaaS products required.',
    icon: 'layout',
  },
];
