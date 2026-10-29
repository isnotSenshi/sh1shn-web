export const navLinks = [
  { name: 'About', url: '#about' },
  { name: 'Experience', url: '#experience' },
  { name: 'Work', url: '#projects' },
  { name: 'Contact', url: '#contact' },
];

export const socialMedia = [
  { name: 'GitHub', url: 'https://github.com/isnotSenshi' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mathiasalss/' },
  { name: 'Email', url: 'mailto:lovera.mathias.gg@gmail.com' },
];

export const email = 'lovera.mathias.gg@gmail.com';

export const experienceData = [
  {
    title: 'Full Stack Developer',
    company: 'WePlan',
    company_url: 'https://weplan-latam.com',
    range: 'December 2021 – Present',
    duties: [
      'Built and maintained full stack web applications for large-scale telecommunications clients using React, TypeScript, Node.js, NestJS, Java and GraphQL.',
      'Migrated multiple legacy Java services to NestJS, from empty repositories to production in Argentina, Paraguay and Uruguay, with near-100% test coverage, while maintaining legacy Java 8 systems.',
      'Designed and managed CI/CD pipelines with Jenkins across dev, QA and production, with SonarQube and Veracode quality gates on every build.',
      'Helped migrate the customer-experience platform from a monolith — a single JS file holding every API call — to micro-frontends with Module Federation, GraphQL BFFs and containerized microservices on OpenShift.',
      'Owned off-hours production deployments in three countries, including rollback procedures and system-stability monitoring.',
    ],
  },
  {
    title: 'Marketing & Sales',
    company: 'Polytech S.A.',
    company_url: 'https://www.polytech.com.ar/',
    range: 'June 2021 – November 2021',
    duties: [
      'Automated internal processes for the sales tool, reducing manual workload and improving team efficiency.',
      'Provided technical and commercial support to clients for hardware component sales.',
    ],
  },
  {
    title: 'Backend Developer',
    company: 'Exisoft S.A.',
    company_url: 'https://exisoft.com.ar/',
    range: 'May 2019 – December 2020',
    duties: [
      'Developed and maintained ESB services for large-scale banking data-archival systems using IBM Integration Bus 10.',
      'Implemented SOAP and REST messaging protocols for enterprise service integration.',
      'Designed SQL databases and stored procedures; built backend services in Java with their technical documentation.',
    ],
  },
];

export const featuredProjects = [
  {
    title: 'Meido 🍵',
    tech: ['Electron', 'React + TS', 'Claude Agent SDK', 'MCP', 'Monaco', 'Ollama'],
    description:
      `A desktop IDE where AI agents live and work alongside you. Each agent keeps a persistent, encrypted memory across sessions,
       and drives the whole IDE through dozens of custom MCP tools: editor, terminals, Git, an HTTP client, a built-in browser,
       read-only Oracle queries, an encrypted secrets vault and a Telegram bot to keep working from the phone.
       Runs on Claude or ChatGPT, or fully local on the GPU with Ollama.`,
  },
  {
    title: 'DeadWeight 🏋️',
    external: 'https://isnotsenshi.github.io/deadweight-info/',
    tech: ['Flutter', 'Dart', 'Android + iOS', 'Google Drive Sync'],
    description:
      `A gamified workout tracker that coaches you like Duolingo — plan and log your training on a real calendar
       while a reactive avatar follows your progress. Local-first with Google Drive sync, reminders and a home-screen widget.`,
  },
  {
    title: 'BP Translator 🍔',
    github: 'https://github.com/isnotSenshi/bp-translator-v1',
    download: 'https://github.com/isnotSenshi/bp-translator-v1/releases/latest/download/bp-translator-Setup.exe',
    tech: ['React + Electron', 'JS', 'Python', 'Manga-OCR'],
    description:
      `A desktop app that translates Japanese manga panels in real time.
       Capture any area of the screen, extract the text with OCR and get instant translations
       powered by OpenAI, Groq or a fully local model — no internet required.`,
  },
];

export const otherProjects = [
  {
    title: 'JessStudio',
    github: null,
    external: 'https://jesstudio-web.onrender.com/',
    tech: ['React + TS', 'Python FastAPI', 'MongoDB'],
    description: 'A booking platform for a nail salon — browse services and book a free slot with online payments via MercadoPago, while the owner manages bookings, schedules and clients from an admin panel.',
  },
  {
    title: 'GitGudGoGambling',
    github: 'https://github.com/isnotSenshi/GitGudGoGambling',
    external: null,
    tech: ['Electron', 'React + TS'],
    description: 'Desktop simulator for Hi-Lo card counting on Infinite Blackjack — tracks a real-time running count, calculates the true count and sizes bets with a Kelly Criterion-based system.',
  },
  {
    title: 'API Tech Race',
    github: 'https://github.com/isnotSenshi/api-tech-race',
    external: null,
    tech: ['Go', 'Java', 'Rust', '.NET', 'JS', 'PostgreSQL'],
    description: 'A race of 8 backend stacks that measures how each technology handles reads, writes and CPU under load — all against the same PostgreSQL database so the comparison stays fair.',
  },
];
