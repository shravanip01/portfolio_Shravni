export type ThemePresetId = 'blush-elegance' | 'lavender-dream' | 'minimal-luxe';
export type ColorMode = 'light' | 'dark';
export type FontPairingId = 'playfair-manrope' | 'cormorant-poppins' | 'dmserif-inter';
export type FontSizeScale = 'compact' | 'comfortable' | 'editorial';
export type BorderRadiusPreset = 'sharp' | 'soft' | 'pill';
export type CardStylePreset = 'editorial' | 'elevated' | 'glass';
export type ButtonStylePreset = 'pill' | 'rounded' | 'minimal';
export type AnimationIntensity = 'subtle' | 'expressive' | 'reduced';

export type SectionId =
  | 'hero'
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'experience'
  | 'creative'
  | 'contact';

export interface SocialLinks {
  github: string;
  linkedin: string;
  instagram?: string;
  behance?: string;
}

export interface ProjectScreenshot {
  title: string;
  caption: string;
  palette: [string, string, string];
  imageUrl?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: 'Web & UI' | 'AI & Systems' | 'Creative Tech' | 'Brand & Product';
  shortDescription: string;
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  thumbnailUrl?: string;
  accentTone: 'blush' | 'lavender' | 'mauve';
  featured?: boolean;
  details: {
    problemStatement: string;
    objective: string;
    keyFeatures: string[];
    challenges: string;
    outcomes: string;
    screenshots: ProjectScreenshot[];
  };
}

export interface SkillItem {
  name: string;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: 'code' | 'globe' | 'sparkles' | 'wrench' | 'palette' | 'heart';
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  year: string;
  location?: string;
  achievements: string[];
  additionalInfo?: string;
  isPlaceholder?: boolean;
}

export interface ExperienceAchievementItem {
  id: string;
  type:
    | 'Internship'
    | 'Work Experience'
    | 'Competition'
    | 'Certification'
    | 'Award'
    | 'Workshop'
    | 'Leadership';
  title: string;
  organization: string;
  period: string;
  description: string;
  link?: string;
}

export interface SectionMeta {
  id: SectionId;
  label: string;
  eyebrow: string;
  heading: string;
  accentWord?: string;
  description: string;
  visible: boolean;
}

export interface DesignSettings {
  theme: ThemePresetId;
  mode: ColorMode;
  customColors: {
    enabled: boolean;
    primary: string;
    secondary: string;
    background: string;
  };
  fontPairing: FontPairingId;
  fontSize: FontSizeScale;
  borderRadius: BorderRadiusPreset;
  cardStyle: CardStylePreset;
  buttonStyle: ButtonStylePreset;
  animationIntensity: AnimationIntensity;
}

export interface PortfolioConfig {
  personal: {
    name: string;
    brandName: string;
    monogram: string;
    title: string;
    typingRoles: string[];
    shortBio: string;
    location: string;
    availabilityBadge: string;
    profileImageUrl: string;
    secondaryImageUrl: string;
    email: string;
    isEmailPlaceholder: boolean;
    resumeUrl: string;
    isResumePlaceholder: boolean;
    socials: SocialLinks;
  };
  about: {
    leadParagraph: string;
    storyParagraph: string;
    educationalSummary: string;
    philosophyQuote: string;
    interests: string[];
    strengths: { title: string; detail: string }[];
  };
  skills: SkillCategory[];
  projects: ProjectItem[];
  education: EducationItem[];
  experienceAndAchievements: ExperienceAchievementItem[];
  creative: {
    quote: string;
    quoteAuthor: string;
    currentlyLearning: string[];
    favouriteTechnologies: string[];
    creativeExperiments: { title: string; note: string }[];
    personalGoals: string[];
    interests: string[];
  };
  contact: {
    headingNote: string;
    responseExpectation: string;
    formNote: string;
  };
  footer: {
    closingMessage: string;
    copyrightOwner: string;
  };
  sections: SectionMeta[];
  design: DesignSettings;
}

/**
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * ---------------------------------------------------------------------------
 * Edit any value below to personalize your portfolio without touching component code.
 * - Replace placeholder personal details, email, and resumeUrl when ready.
 * - Add items to `experienceAndAchievements` when you have verified entries;
 *   when empty (`[]`), that section is hidden automatically.
 */
export const defaultPortfolioConfig: PortfolioConfig = {
  personal: {
    name: 'Elena Vance',
    brandName: 'elena.studio',
    monogram: 'EV',
    title: 'Creative Technologist & UI/UX Designer',
    typingRoles: [
      'Creative Technologist',
      'Frontend & UI Designer',
      'AI & Interactive Systems Builder',
      'Minimalist Digital Storyteller',
    ],
    shortBio:
      'Creating meaningful digital experiences with creativity, curiosity and technology.',
    location: 'Available Worldwide · Remote',
    availabilityBadge: 'Open to Creative & Tech Collaborations',
    profileImageUrl: '',
    secondaryImageUrl: '',
    email: 'hello@elenavance.example.com',
    isEmailPlaceholder: true,
    resumeUrl: '',
    isResumePlaceholder: true,
    socials: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com',
    },
  },

  about: {
    leadParagraph:
      'I bridge editorial aesthetics with thoughtful engineering—crafting interfaces and intelligent tools that feel calm, intentional, and deeply human.',
    storyParagraph:
      'Currently exploring the intersection of modern frontend architecture, human-centered UI/UX, and applied artificial intelligence. I believe great software should carry the warmth and clarity of a well-composed magazine spread.',
    educationalSummary:
      'Pursuing undergraduate studies in Computer Science & Design Thinking, with a focus on interactive web systems and human-AI collaboration.',
    philosophyQuote:
      'Clarity is the quietest form of luxury—every pixel, pause, and interaction should earn its place.',
    interests: [
      'Editorial Web Design',
      'Human-Centered AI',
      'Design Systems',
      'Micro-Interactions',
      'Visual Storytelling',
    ],
    strengths: [
      {
        title: 'Aesthetic Precision',
        detail: 'Balancing typography, whitespace, and soft color hierarchies for effortless readability.',
      },
      {
        title: 'Systems Thinking',
        detail: 'Structuring scalable components, centralized tokens, and clean TypeScript architectures.',
      },
      {
        title: 'Curious Prototyping',
        detail: 'Turning early sketches and AI experiments into responsive, tactile web experiences.',
      },
    ],
  },

  skills: [
    {
      id: 'programming',
      title: 'Programming Languages',
      subtitle: 'Core languages for logic & systems',
      icon: 'code',
      items: [
        { name: 'Python', tag: 'Automation & AI' },
        { name: 'TypeScript', tag: 'Type-safe UI' },
        { name: 'JavaScript (ES6+)' },
        { name: 'HTML5 & CSS3' },
        { name: 'SQL' },
      ],
    },
    {
      id: 'web-dev',
      title: 'Web Development',
      subtitle: 'Modern, responsive interfaces',
      icon: 'globe',
      items: [
        { name: 'React & Next.js' },
        { name: 'Tailwind CSS' },
        { name: 'Framer Motion' },
        { name: 'Responsive Design' },
        { name: 'Accessibility (a11y)' },
        { name: 'REST APIs' },
      ],
    },
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning',
      subtitle: 'Intelligent & assistive workflows',
      icon: 'sparkles',
      items: [
        { name: 'Prompt Engineering' },
        { name: 'LLM Integration' },
        { name: 'Data Preprocessing' },
        { name: 'AI Workflow Design' },
        { name: 'Exploratory Analysis' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Technologies',
      subtitle: 'Daily engineering ecosystem',
      icon: 'wrench',
      items: [
        { name: 'Git & GitHub' },
        { name: 'Vite' },
        { name: 'Figma' },
        { name: 'VS Code' },
        { name: 'Vercel' },
      ],
    },
    {
      id: 'creative',
      title: 'Creative Skills',
      subtitle: 'Brand, layout & visual craft',
      icon: 'palette',
      items: [
        { name: 'Editorial Layout Design' },
        { name: 'UI/UX Prototyping' },
        { name: 'Color & Typography Systems' },
        { name: 'Digital Moodboarding' },
        { name: 'Visual Direction' },
      ],
    },
    {
      id: 'soft',
      title: 'Soft Skills',
      subtitle: 'Collaboration & mindset',
      icon: 'heart',
      items: [
        { name: 'Visual Storytelling' },
        { name: 'Clear Documentation' },
        { name: 'Iterative Problem Solving' },
        { name: 'Empathetic User Research' },
        { name: 'Self-Directed Learning' },
      ],
    },
  ],

  projects: [
    {
      id: 'atelier-journal',
      number: '01',
      title: 'Atelier — Editorial Moodboard & Design System',
      category: 'Web & UI',
      shortDescription:
        'A Pinterest-inspired digital curation workspace featuring live palette tokenization, masonry-editorial grids, and keyboard-first navigation.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      githubUrl: 'https://github.com',
      liveDemoUrl: 'https://example.com',
      accentTone: 'blush',
      featured: true,
      details: {
        problemStatement:
          'Creative moodboards often feel cluttered with heavy chrome, distracting from the visual rhythm of typography, color swatches, and imagery.',
        objective:
          'Build a calm, magazine-like curation canvas where designers can organize visual references and preview color harmonies in real time.',
        keyFeatures: [
          'Live CSS custom-property theme engine with instant palette switching',
          'Asymmetric editorial grid adapting gracefully from mobile to desktop',
          'Accessible keyboard navigation and reduced-motion support',
          'Exportable design token snapshots for frontend handoff',
        ],
        challenges:
          'Maintaining crisp text contrast across soft pastel surfaces in both light and dark modes required carefully calibrated surface-to-ink ratios.',
        outcomes:
          'Delivered a reusable component architecture with smooth 60fps transitions and zero layout shift across responsive breakpoints.',
        screenshots: [
          {
            title: 'Editorial Canvas View',
            caption: 'Asymmetric card rhythm with blush & cream token preview',
            palette: ['#FFF9F5', '#F4C7D5', '#493642'],
          },
          {
            title: 'Palette Inspector',
            caption: 'Real-time contrast and typography scale controls',
            palette: ['#E8DFF5', '#E8A9BD', '#493642'],
          },
        ],
      },
    },
    {
      id: 'muse-ai-studio',
      number: '02',
      title: 'Muse — Mindful AI Writing & Brief Assistant',
      category: 'AI & Systems',
      shortDescription:
        'An intentional AI workspace that helps creatives structure project briefs, refine tone, and organize research notes without cognitive overload.',
      technologies: ['Python', 'TypeScript', 'React', 'Prompt Workflows'],
      githubUrl: 'https://github.com',
      liveDemoUrl: 'https://example.com',
      accentTone: 'lavender',
      details: {
        problemStatement:
          'Standard chat interfaces bury structured creative briefs inside long, linear message threads that are hard to revisit and edit.',
        objective:
          'Pair structured prompt templates with a distraction-free editorial document pane for effortless iterative drafting.',
        keyFeatures: [
          'Modular brief templates for branding, UX case studies, and product specs',
          'Tone calibration controls (editorial, concise, technical)',
          'Side-by-side outline and live preview editing',
        ],
        challenges:
          'Designing prompt pipelines that remain predictable and editable without locking users into rigid forms.',
        outcomes:
          'Created a clean, modular interface prototype demonstrating calm human-AI co-writing workflows.',
        screenshots: [
          {
            title: 'Brief Composer',
            caption: 'Structured prompt blocks paired with live editorial preview',
            palette: ['#FAF8FF', '#E8DFF5', '#493642'],
          },
        ],
      },
    },
    {
      id: 'petal-commerce',
      number: '03',
      title: 'Petal & Form — Minimalist Brand Storefront',
      category: 'Brand & Product',
      shortDescription:
        'A luxury-inspired botanical & stationery storefront concept emphasizing tactile micro-interactions, soft shadows, and fluid mobile checkout.',
      technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Figma'],
      githubUrl: 'https://github.com',
      liveDemoUrl: 'https://example.com',
      accentTone: 'mauve',
      details: {
        problemStatement:
          'Many e-commerce templates feel transactional and visually noisy, eroding the perceived craft of boutique lifestyle brands.',
        objective:
          'Craft a serene, story-first storefront with generous whitespace, interactive product previews, and accessible cart flows.',
        keyFeatures: [
          'Editorial lookbook sections woven naturally into product discovery',
          'Slide-over bag drawer with instant quantity updates and subtotal clarity',
          'Touch-friendly mobile gallery and variant selectors',
        ],
        challenges:
          'Balancing rich imagery and motion with fast initial load and smooth mobile scrolling.',
        outcomes:
          'Established a cohesive design system with reusable product cards, badges, and responsive drawer patterns.',
        screenshots: [
          {
            title: 'Lookbook Hero',
            caption: 'Minimalist luxury product storytelling layout',
            palette: ['#FFF9F5', '#E8A9BD', '#B88A9A'],
          },
        ],
      },
    },
    {
      id: 'aura-habitracker',
      number: '04',
      title: 'Aura — Gentle Daily Rituals & Focus Companion',
      category: 'Creative Tech',
      shortDescription:
        'A soft, non-punitive focus timer and daily intention tracker designed around calm visual feedback and gentle progress rings.',
      technologies: ['React', 'TypeScript', 'Web Audio', 'CSS Variables'],
      githubUrl: 'https://github.com',
      accentTone: 'blush',
      details: {
        problemStatement:
          'Productivity apps often rely on harsh red streaks and gamified urgency that increase anxiety rather than supporting steady focus.',
        objective:
          'Design a soothing, aesthetic focus companion with customizable themes, gentle timers, and reflective end-of-day notes.',
        keyFeatures: [
          'Customizable Pomodoro intervals with subtle visual breathing cues',
          'Local persistence for daily intentions and reflection prompts',
          'Light and dark velvet modes for evening study sessions',
        ],
        challenges:
          'Keeping timer state accurate across tab switches while keeping the UI serene and uncluttered.',
        outcomes:
          'Built a lightweight, zero-dependency timer engine wrapped in a warm, tactile interface.',
        screenshots: [
          {
            title: 'Focus Sanctuary',
            caption: 'Calm timer dial with daily intention card',
            palette: ['#FFF9F5', '#F4C7D5', '#E8DFF5'],
          },
        ],
      },
    },
  ],

  education: [
    {
      id: 'edu-1',
      institution: 'Your University / Institute Name',
      degree: 'B.Tech / B.S. in Computer Science & Engineering (Editable Placeholder)',
      year: '2024 — Present',
      location: 'City, Country',
      achievements: [
        'Relevant coursework: Data Structures, Web Technologies, Design Thinking, Intro to AI',
        'Placeholder for Dean’s List, club leadership, or academic honors',
      ],
      additionalInfo:
        'Update this entry in src/config/portfolio.ts with your real institution, degree, and verified milestones.',
      isPlaceholder: true,
    },
    {
      id: 'edu-2',
      institution: 'Your Higher Secondary / High School',
      degree: 'Higher Secondary Certificate — Science & Mathematics (Editable Placeholder)',
      year: '2022 — 2024',
      location: 'City, Country',
      achievements: [
        'Placeholder for academic distinction or creative/tech society participation',
      ],
      additionalInfo:
        'Replace with your actual school details or remove if you prefer a single-entry timeline.',
      isPlaceholder: true,
    },
  ],

  /**
   * EXPERIENCE & ACHIEVEMENTS
   * Leave empty (`[]`) to automatically hide this section until you add verified items.
   * Example item format:
   * {
   *   id: 'exp-1',
   *   type: 'Internship',
   *   title: 'UI/UX & Frontend Intern',
   *   organization: 'Studio Name',
   *   period: 'Summer 2025',
   *   description: 'Designed and implemented responsive component libraries...',
   *   link: 'https://example.com',
   * }
   */
  experienceAndAchievements: [],

  creative: {
    quote: 'She designed a life—and a codebase—that felt like a quiet Sunday morning.',
    quoteAuthor: 'Personal Studio Note',
    currentlyLearning: [
      'Design Engineering & Fluid Typography',
      'Human-Centered AI Interfaces',
      'Interactive SVG & Motion Choreography',
    ],
    favouriteTechnologies: [
      'React + TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Python',
      'Figma',
    ],
    creativeExperiments: [
      {
        title: 'Editorial Color Tokenizers',
        note: 'Exploring how soft pastel palettes can maintain WCAG AA contrast in both light and dark modes.',
      },
      {
        title: 'Micro-Typography Studies',
        note: 'Pairing high-contrast italic serifs with geometric sans-serifs for digital magazines.',
      },
    ],
    personalGoals: [
      'Ship thoughtful open-source UI kits with accessibility built in',
      'Collaborate with founders & studios on expressive brand websites',
      'Document every project as a clear, honest case study',
    ],
    interests: [
      'Pinterest Moodboarding',
      'Matcha & Café Sketching',
      'Minimalist Stationery',
      'Indie Web Design',
      'Editorial Photography',
    ],
  },

  contact: {
    headingNote:
      'Whether you have a project in mind, want to collaborate on a creative build, or just wish to say hello—my inbox is always open.',
    responseExpectation: 'Typically replies within 24–48 hours.',
    formNote:
      'This portfolio runs as a static site without a backend mail server. Submitting the form validates your message and opens your default email client with everything pre-filled—or you can copy my email directly.',
  },

  footer: {
    closingMessage: 'Crafted with intention, curiosity, and a soft spot for good typography.',
    copyrightOwner: 'Elena Vance',
  },

  sections: [
    {
      id: 'hero',
      label: 'Home',
      eyebrow: 'Digital Identity',
      heading: 'Home',
      description: 'Introduction & visual welcome',
      visible: true,
    },
    {
      id: 'about',
      label: 'About',
      eyebrow: '01 · Editorial Note',
      heading: 'About',
      accentWord: 'Me',
      description: 'Story, philosophy, and the creative mind behind the screen.',
      visible: true,
    },
    {
      id: 'skills',
      label: 'Skills',
      eyebrow: '02 · Craft & Capabilities',
      heading: 'Skills &',
      accentWord: 'Expertise',
      description: 'A curated toolkit across engineering, AI exploration, and visual design.',
      visible: true,
    },
    {
      id: 'projects',
      label: 'Projects',
      eyebrow: '03 · Selected Works',
      heading: 'Featured',
      accentWord: 'Projects',
      description: 'Thoughtful digital products, interactive studies, and creative builds.',
      visible: true,
    },
    {
      id: 'education',
      label: 'Education',
      eyebrow: '04 · Academic Foundation',
      heading: 'Education',
      accentWord: 'Timeline',
      description: 'Academic milestones and ongoing learning foundations.',
      visible: true,
    },
    {
      id: 'experience',
      label: 'Experience',
      eyebrow: '05 · Milestones',
      heading: 'Experience &',
      accentWord: 'Achievements',
      description: 'Internships, certifications, competitions, and leadership.',
      visible: true,
    },
    {
      id: 'creative',
      label: 'Studio',
      eyebrow: '06 · Personal Moodboard',
      heading: 'Creative',
      accentWord: 'Corner',
      description: 'Experiments, inspirations, current studies, and personal notes.',
      visible: true,
    },
    {
      id: 'contact',
      label: 'Contact',
      eyebrow: '07 · Say Hello',
      heading: "Let's",
      accentWord: 'Connect',
      description: 'Open for collaborations, internships, and creative conversations.',
      visible: true,
    },
  ],

  design: {
    theme: 'blush-elegance',
    mode: 'light',
    customColors: {
      enabled: false,
      primary: '#E8A9BD',
      secondary: '#B88A9A',
      background: '#FFF9F5',
    },
    fontPairing: 'playfair-manrope',
    fontSize: 'comfortable',
    borderRadius: 'soft',
    cardStyle: 'editorial',
    buttonStyle: 'pill',
    animationIntensity: 'subtle',
  },
};
