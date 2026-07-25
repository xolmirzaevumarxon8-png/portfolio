export interface MultiLangString {
  en: string;
  uz: string;
}

export interface BlogPost {
  id: string;
  title: MultiLangString;
  date: string;
  readTime: string;
  category: string;
  image: string;
  snippet: MultiLangString;
  tags: string[];
  content: MultiLangString;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: MultiLangString;
  overview: MultiLangString;
  image: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  metrics: { label: MultiLangString; value: string }[];
  architecture: {
    diagramType: string;
    description: MultiLangString;
    keyComponents: string[];
    diagramComponents: string[];
  };
  apiDesign: {
    protocol: string;
    endpoints: { method: string; path: string; desc: MultiLangString }[];
  };
  database: {
    type: string;
    tables: string[];
    optimization: MultiLangString;
  };
  challenges: { problem: MultiLangString; solution: MultiLangString }[];
}

export interface PortfolioData {
  developer: {
    name: string;
    title: MultiLangString;
    headline: MultiLangString;
    subheadline: MultiLangString;
    bio: MultiLangString;
    status: MultiLangString;
    location: MultiLangString;
    experienceYears: number;
    completedProjects: number;
    socials: {
      github: string;
      telegram: string;
      instagram: string;
      linkedin: string;
      email: string;
      resume: string;
    };
  };
  codeSnippet: {
    fileName: string;
    filename: string;
    language: string;
    code: string;
  };
  skills: {
    category: MultiLangString;
    skills: { name: string; level: number; icon: string; color: string; experience: string; description: MultiLangString }[];
  }[];
  experiences: {
    id: string;
    role: MultiLangString;
    type: MultiLangString;
    company: string;
    location: string;
    period: string;
    description: MultiLangString;
    highlightColor: string;
    tech: string[];
    technologies: string[];
    achievements: MultiLangString[];
  }[];
  projects: ProjectItem[];
  services: {
    id: string;
    title: MultiLangString;
    description: MultiLangString;
    fullDesc: MultiLangString;
    icon: string;
    gradient: string;
    features: MultiLangString[];
    deliverables: MultiLangString[];
  }[];
  testimonials: {
    id: string;
    name: string;
    role: MultiLangString;
    company: string;
    avatar: string;
    quote: MultiLangString;
    rating: number;
  }[];
  blogs: BlogPost[];
  githubStats: {
    username: string;
    totalStars: number;
    followers: number;
    contributionsThisYear: number;
    commitStreakDays: number;
    topLanguages: { name: string; percentage: number; color: string }[];
    recentRepos: { name: string; desc: string; stars: number; forks: number; lang: string }[];
  };
}

export const PORTFOLIO_DATA: PortfolioData = {
  developer: {
    name: 'Xolmirzaev Umarxon',
    title: {
      en: 'Full Stack & Frontend Developer',
      uz: 'Full Stack va Frontend Dasturchi',
    },
    headline: {
      en: 'Crafting Modern, Fast & Interactive Web Applications',
      uz: 'Zamonaviy, Tezkor va Interaktiv Veb-Ilovalar Yaratuvchi',
    },
    subheadline: {
      en: 'Algoritm Learning Center Graduate • React & Next.js Ecosystem • REST APIs & Clean Architecture',
      uz: 'Algoritm O’quv Markazi Bitiruvchisi • React & Next.js Ekotizimi • REST API va Toza Kod',
    },
    bio: {
      en: 'Assalomu alaykum! I am a Frontend / Full Stack Developer and a graduate of the Algoritm Learning Center. My passion for programming drives me to master modern web technologies. I specialize in building modern, fast, and responsive web applications using HTML, CSS, JavaScript, React, and Next.js with clean architecture and intuition-first UX.',
      uz: 'Assalomu alaykum! Men Frontend va Full Stack dasturchiman va Algoritm O’quv Markazini muvaffaqiyatli tamomlaganman. Asosan HTML, CSS, JavaScript va React texnologiyalari yordamida zamonaviy, tezkor va responsiv veb-sayt hamda veb-ilovalar yarataman. Har bir loyihada toza va tushunarli kod yozish, foydalanuvchi uchun qulay interfeys yaratish va sifatli natijaga erishishga alohida e’tibor beraman.',
    },
    status: {
      en: 'Available for Hire & Projects',
      uz: 'Yangi Loyihalar uchun Ochiq',
    },
    location: {
      en: 'Tashkent, Uzbekistan',
      uz: 'Toshkent, O’zbekiston',
    },
    experienceYears: 1,
    completedProjects: 12,
    socials: {
      github: 'https://github.com/xolmirzaevumarxon8-png',
      telegram: 'https://t.me/EASLC34',
      instagram: 'https://instagram.com/xolmirzaev________',
      linkedin: 'https://github.com/xolmirzaevumarxon8-png',
      email: 'syrexvpotoke@gmail.com',
      resume: '/resume.pdf',
    },
  },
  codeSnippet: {
    fileName: 'UmarxonArchitecture.ts',
    filename: 'UmarxonArchitecture.ts',
    language: 'typescript',
    code: `// Xolmirzaev Umarxon — Clean Code Architecture
import { ReactEngine, NextRouter, RESTApi } from '@xolmirzaev/core';

export class FrontendArchitect implements Developer {
  private name: string = 'Xolmirzaev Umarxon';
  private education: string = 'Algoritm Learning Center';
  private stack: string[] = ['React 19', 'Next.js 15', 'TypeScript', 'Tailwind v4'];

  public async createWebProduct(clientRequest: ProjectScope): Promise<Result> {
    const ui = await ReactEngine.buildResponsiveUI(clientRequest.specs);
    const api = await RESTApi.integrateEndpoints(clientRequest.backend);
    
    return {
      quality: '100% Clean Code',
      performance: 'Sub-second rendering',
      status: 'SUCCESS',
    };
  }
}`,
  },
  skills: [
    {
      category: { en: 'Frontend Engineering', uz: 'Frontend Texnologiyalari' },
      skills: [
        {
          name: 'React 19',
          level: 92,
          icon: 'Atom',
          color: 'rgba(97, 218, 251, 0.15)',
          experience: '1 yr',
          description: { en: 'Building interactive SPAs with custom hooks & context API.', uz: 'Custom hook va Context API bilan interaktiv SPA ilovalar yozish.' },
        },
        {
          name: 'Next.js 15',
          level: 88,
          icon: 'Globe',
          color: 'rgba(255, 255, 255, 0.15)',
          experience: '1 yr',
          description: { en: 'App router, Server Components, SSR & API routes.', uz: 'App router, Server Komponentlar va SSR integratsiyasi.' },
        },
        {
          name: 'TypeScript',
          level: 85,
          icon: 'FileCode',
          color: 'rgba(49, 120, 198, 0.15)',
          experience: '1 yr',
          description: { en: 'Strict type safety, interfaces & modular design.', uz: 'Qat’iy tiplashtirish va modulli arxitektura.' },
        },
        {
          name: 'Tailwind CSS v4',
          level: 95,
          icon: 'Palette',
          color: 'rgba(6, 182, 212, 0.15)',
          experience: '1 yr',
          description: { en: 'Utility-first modern responsive UI & themes.', uz: 'Zamonaviy va responsiv UI hamda mavzular dizayni.' },
        },
        {
          name: 'HTML5 & CSS3',
          level: 98,
          icon: 'Layout',
          color: 'rgba(227, 79, 38, 0.15)',
          experience: '1 yr',
          description: { en: 'Semantic structure, grid layout & flexbox.', uz: 'Semantik HTML struktura va Flex/Grid joylashuv.' },
        },
        {
          name: 'Framer Motion',
          level: 86,
          icon: 'Sparkles',
          color: 'rgba(168, 85, 247, 0.15)',
          experience: '1 yr',
          description: { en: 'Fluid animations, page transitions & micro UX.', uz: 'Silliq animatsiyalar va UX interaktivlik.' },
        },
      ],
    },
    {
      category: { en: 'Backend & Tools', uz: 'Backend va Instrumentlar' },
      skills: [
        {
          name: 'REST APIs',
          level: 88,
          icon: 'Cpu',
          color: 'rgba(16, 185, 129, 0.15)',
          experience: '1 yr',
          description: { en: 'HTTP methods, async data handling & JSON parsing.', uz: 'HTTP so’rovlar, asinxron ma’lumotlar va JSON integratsiyasi.' },
        },
        {
          name: 'JSON & Async Data',
          level: 92,
          icon: 'Database',
          color: 'rgba(245, 158, 11, 0.15)',
          experience: '1 yr',
          description: { en: 'Managing client-side state caching & storage.', uz: 'Mijoz tomonidagi kesh va ma’lumotlar oqimini boshqarish.' },
        },
        {
          name: 'Git & GitHub',
          level: 90,
          icon: 'GitBranch',
          color: 'rgba(240, 80, 50, 0.15)',
          experience: '1 yr',
          description: { en: 'Version control, branching & project tracking.', uz: 'Versiyalar nazorati va GitHub omborlari bilan ishlash.' },
        },
        {
          name: 'Node.js Basics',
          level: 78,
          icon: 'Server',
          color: 'rgba(131, 205, 41, 0.15)',
          experience: '1 yr',
          description: { en: 'Basic backend route handlers & Express API servers.', uz: 'Asosiy backend server va Express endpoint yozish.' },
        },
        {
          name: 'Vite & Webpack',
          level: 85,
          icon: 'Zap',
          color: 'rgba(189, 52, 254, 0.15)',
          experience: '1 yr',
          description: { en: 'Fast frontend building & module bundling.', uz: 'Tezkor frontend loyihalarni yig’ish va paketlash.' },
        },
      ],
    },
  ],
  experiences: [
    {
      id: 'exp-1',
      role: { en: 'Frontend & Full Stack Developer', uz: 'Frontend va Full Stack Dasturchi' },
      type: { en: 'Full-Time / Freelance', uz: 'Full-Time / Frilans' },
      company: 'Algoritm Learning Center / Freelance',
      location: 'Tashkent, UZ',
      period: '2025 – Present',
      highlightColor: '#7C3AED',
      description: {
        en: 'Built interactive React & Next.js applications with REST API integrations, responsive UI components, and state management.',
        uz: 'Algoritm O’quv Markazida va frilans loyihalarda React & Next.js texnologiyalari asosida tezkor, responsiv veb-saytlar va API integratsiyalarini amalga oshirdim.',
      },
      tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Git', 'REST API'],
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Git', 'REST API'],
      achievements: [
        { en: 'Graduated Algoritm Learning Center with distinction', uz: 'Algoritm O’quv Markazini muvaffaqiyatli tamomladim' },
        { en: 'Developed 10+ responsive web applications with 100% mobile responsiveness', uz: '10+ ta responsiv va toza kodli veb-ilovalarni yaratdim' },
      ],
    },
  ],
  projects: [
    {
      id: 'project-1',
      title: 'Algoritm EdTech Learning Portal',
      category: 'Full Stack',
      tagline: {
        en: 'Interactive Online Education & Course Management Platform',
        uz: 'Interaktiv Onlayn Ta’lim va Kurslarni Boshqarish Platformasi',
      },
      overview: {
        en: 'Modern EdTech platform with real-time course browsing, user authentication, interactive code assignments, and progress analytics.',
        uz: 'Kurslarni ko’rish, foydalanuvchilar autentifikatsiyasi va amaliy topshiriqlarni topshirish imkoniyatiga ega EdTech ta’lim platformasi.',
      },
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
      techStack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'REST API'],
      liveUrl: 'https://github.com/xolmirzaevumarxon8-png',
      githubUrl: 'https://github.com/xolmirzaevumarxon8-png',
      metrics: [
        { label: { en: 'Lighthouse Score', uz: 'Tezlik Reytingi' }, value: '99/100' },
        { label: { en: 'API Speed', uz: 'API Tezligi' }, value: '< 120ms' },
        { label: { en: 'Mobile Responsive', uz: 'Qurilmalar Mosligi' }, value: '100%' },
      ],
      architecture: {
        diagramType: 'Client-Server REST',
        description: {
          en: 'Modular Next.js App Router architecture leveraging React Server Components for ultra-fast page rendering.',
          uz: 'Next.js App Router arxitekturasi va React Server Components yordamida sahifalarni lahzalik yuklash.',
        },
        keyComponents: ['Auth Gateway', 'Course API Service', 'Responsive UI Kit'],
        diagramComponents: ['Auth Gateway', 'Course API Service', 'Responsive UI Kit'],
      },
      apiDesign: {
        protocol: 'REST / JSON',
        endpoints: [
          { method: 'GET', path: '/api/v1/courses', desc: { en: 'Fetch available courses', uz: 'Mavjud kurslar ro’yxatini olish' } },
          { method: 'POST', path: '/api/v1/enroll', desc: { en: 'User course registration', uz: 'Foydalanuvchini kursga yozish' } },
        ],
      },
      database: {
        type: 'JSON & Cloud Database',
        tables: ['Users', 'Courses', 'Enrollments', 'Submissions'],
        optimization: {
          en: 'Optimized state caching with React Query and local storage persistence.',
          uz: 'React Query va mahalliylashtirilgan kesh yordamida tezkor ma’lumot berish.',
        },
      },
      challenges: [
        {
          problem: { en: 'Optimizing mobile responsive layout across all screen sizes.', uz: 'Barcha ekran o’lchamlari uchun responsiv interfeysni optimallashtirish.' },
          solution: { en: 'Implemented mobile-first Tailwind design grid with CSS container queries.', uz: 'Mobile-first Tailwind CSS joylashuv va container so’rovlaridan foydalanildi.' },
        },
      ],
    },
    {
      id: 'project-2',
      title: 'Full Stack E-Commerce Engine',
      category: 'E-Commerce',
      tagline: {
        en: 'High-Performance Online Shop with Cart & Checkout Integration',
        uz: 'Savatcha va To’lov Integratsiyasiga Ega Tezkor Onlayn Do’kon',
      },
      overview: {
        en: 'Feature-packed e-commerce web application with product search, category filtering, cart management, and order checkout flow.',
        uz: 'Mahsulotlar qidiruvi, filtrlar, savatcha va buyurtmalarni rasmiylashtirish tizimiga ega zamonaviy onlayn do’kon.',
      },
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1200&auto=format&fit=crop',
      techStack: ['React', 'JavaScript', 'Tailwind CSS', 'REST API', 'Framer Motion'],
      liveUrl: 'https://github.com/xolmirzaevumarxon8-png',
      githubUrl: 'https://github.com/xolmirzaevumarxon8-png',
      metrics: [
        { label: { en: 'Load Time', uz: 'Yuklanish Vaqti' }, value: '0.4s' },
        { label: { en: 'Cart Conversion', uz: 'Savatcha Samadorligi' }, value: '98%' },
        { label: { en: 'Mobile Responsive', uz: 'Qurilmalar Mosligi' }, value: '100%' },
      ],
      architecture: {
        diagramType: 'React Single Page App',
        description: {
          en: 'Decoupled frontend SPA interacting with REST APIs and stateful shopping cart context.',
          uz: 'REST API va dinamik savatcha konteksti bilan ishlovchi React Single Page loyihasi.',
        },
        keyComponents: ['Product Grid', 'Cart Drawer', 'Checkout Form'],
        diagramComponents: ['Product Grid', 'Cart Drawer', 'Checkout Form'],
      },
      apiDesign: {
        protocol: 'REST API',
        endpoints: [
          { method: 'GET', path: '/api/products', desc: { en: 'Fetch product catalog', uz: 'Mahsulotlar katalogini olish' } },
        ],
      },
      database: {
        type: 'REST Data Provider',
        tables: ['Products', 'Categories', 'Orders', 'Cart'],
        optimization: {
          en: 'Debounced search input with dynamic client-side filtering.',
          uz: 'Qidiruv panelini optimallashtirish va tezkor klient-side filtrlash.',
        },
      },
      challenges: [
        {
          problem: { en: 'Handling state synchronization during shopping cart updates.', uz: 'Savatchani yangilashda holatlar sinxronizatsiyasini ta’minlash.' },
          solution: { en: 'Created centralized Context Provider with local storage sync.', uz: 'Local storage sinxronizatsiyasiga ega markazlashgan Context Provider yaratildi.' },
        },
      ],
    },
  ],
  services: [
    {
      id: 'service-1',
      title: { en: 'Frontend Web Development', uz: 'Frontend Veb-Dasturlash' },
      description: {
        en: 'Building modern, fast, and 100% responsive web applications using React, Next.js, TypeScript, and Tailwind CSS.',
        uz: 'React, Next.js, TypeScript va Tailwind CSS yordamida zamonaviy, tezkor va responsiv veb-saytlar hamda ilovalar yaratish.',
      },
      fullDesc: {
        en: 'Custom web application design and development built with modern components, clean architecture, responsive layouts, and SEO-friendly structures.',
        uz: 'Zamonaviy komponentlar, toza arxitektura, responsiv layout hamda SEO standartlariga to’liq mos keluvchi individual veb-sayt va veb-ilovalarni yaratish.',
      },
      icon: 'Layout',
      gradient: 'from-purple-900/40 via-purple-600/20 to-transparent',
      features: [
        { en: 'Clean & Readable Codebase', uz: 'Toza va Tushunarli Kod Strukturas' },
        { en: '100% Mobile & Desktop Responsiveness', uz: 'Barcha Qurilmalar uchun 100% Responsivlik' },
        { en: 'Smooth Animations & Micro-interactions', uz: 'Silliq Animatsiyalar va UX Interaktivlik' },
      ],
      deliverables: [
        { en: 'Production-ready Source Code', uz: 'Foydalanishga Tayyor Kod Bazasi' },
        { en: 'Cross-browser Compatibility', uz: 'Barcha Brauzerlar bilan Moslik' },
        { en: 'Fast Page Loading Performance', uz: 'Maksimal Yuklanish Tezligi' },
      ],
    },
    {
      id: 'service-2',
      title: { en: 'API Integration & Full Stack Logic', uz: 'API Integratsiyasi va Full Stack Mantiq' },
      description: {
        en: 'Connecting frontend UI to REST APIs, handling JSON asynchronous data, authentication, and state management.',
        uz: 'Frontend interfeysini REST API larga ulash, JSON ma’lumotlar, autentifikatsiya va holatlarni boshqarish.',
      },
      fullDesc: {
        en: 'Seamless REST API integration, asynchronous data flows, state synchronization, form validations, and backend connection handling.',
        uz: 'REST API bilan uzviy bog’lanish, asinxron ma’lumotlar almashtirish, kesh va holatlarni boshqarish hamda backend bilan integratsiyani ta’minlash.',
      },
      icon: 'Cpu',
      gradient: 'from-cyan-900/40 via-blue-600/20 to-transparent',
      features: [
        { en: 'REST API & JSON Data Handling', uz: 'REST API va JSON Ma’lumotlar bilan Ishlash' },
        { en: 'State Management & Caching', uz: 'Kesh va Holatlarni Boshqarish' },
        { en: 'Git & GitHub Version Control', uz: 'Git va GitHub Versiyalar Nazorati' },
      ],
      deliverables: [
        { en: 'REST Endpoint Integration', uz: 'REST API Bilan Integratsiya' },
        { en: 'Secure Async Data Fetching', uz: 'Xavfsiz Asinxron Ma’lumot Olish' },
        { en: 'Optimized State Caching', uz: 'Optimallashgan Kesh Holati' },
      ],
    },
  ],
  testimonials: [
    {
      id: 'testimonial-1',
      name: 'Algoritm Learning Center Mentor',
      role: { en: 'Lead Frontend Instructor', uz: 'Asosiy Frontend Ustozi' },
      company: 'Algoritm O’quv Markazi',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
      quote: {
        en: 'Umarxon demonstrated exceptional diligence and problem-solving skills throughout his frontend studies at Algoritm.',
        uz: 'Umarxon Algoritm o’quv markazidagi ta’lim davomida o’zining tirishqoqligi, toza kod yozishi va har bir loyihaga mas’uliyat bilan yondashishi bilan ajralib turdi.',
      },
      rating: 5,
    },
  ],
  blogs: [
    {
      id: 'blog-1',
      title: {
        en: 'Mastering React 19 Components & REST API Integrations',
        uz: 'React 19 Komponentlari va REST API Integratsiyasini O’rganish',
      },
      date: 'Jan 24, 2026',
      readTime: '4 min read',
      category: 'ARCHITECTURE',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
      snippet: {
        en: 'Key principles for writing clean, reusable React components and connecting them seamlessly to RESTful backend endpoints.',
        uz: 'Toza va qayta ishlatiladigan React komponentlarini yozish va ularni REST API so’rovlariga ulash bo’yicha asosiy maslahatlar.',
      },
      tags: ['React', 'REST API', 'JavaScript', 'Clean Code'],
      content: {
        en: 'Writing clean code in React requires separating UI presentation from data fetching logic. Using custom hooks and async/await for REST API calls ensures maintainable architecture.',
        uz: 'React-da toza kod yozish interfeys mantiqini ma’lumot olishdan ajratishni talab qiladi. Custom hook-lar va async/await funksiyalari orqali kodingiz o’qishga va saqlashga juda qulay bo’ladi.',
      },
    },
  ],
  githubStats: {
    username: 'xolmirzaevumarxon8-png',
    totalStars: 43,
    followers: 18,
    contributionsThisYear: 610,
    commitStreakDays: 14,
    topLanguages: [
      { name: 'TypeScript', percentage: 45, color: '#3178C6' },
      { name: 'JavaScript', percentage: 30, color: '#F7DF1E' },
      { name: 'HTML/CSS', percentage: 15, color: '#E34F26' },
      { name: 'Tailwind CSS', percentage: 10, color: '#06B6D4' },
    ],
    recentRepos: [
      { name: 'algoritm-edtech-portal', desc: 'EdTech Course Learning Application built with Next.js & React', stars: 12, forks: 4, lang: 'TypeScript' },
      { name: 'react-ecommerce-shop', desc: 'Full Stack Online Shop with Cart & REST API integration', stars: 15, forks: 6, lang: 'JavaScript' },
      { name: 'portfolio-v2-luxury', desc: 'Award-winning futuristic developer portfolio website', stars: 16, forks: 8, lang: 'TypeScript' },
    ],
  },
};
