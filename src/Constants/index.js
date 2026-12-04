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
      'Migrated multiple legacy Java services to NestJS, from empty repositories to production in Argentina, Paraguay and Uruguay, with up to 99% test coverage, a client requirement we met.',
      'Upgraded legacy Java services from Java 8 to Java 21 and 25 with Spring Boot 4, keeping them stable in production.',
      'Integrated a Kafka producer for mobile app notifications, owning the secure connection (SASL/SCRAM) and the message format.',
      'Designed and managed CI/CD pipelines with Jenkins across dev, QA and production, with SonarQube and Veracode quality gates on every build.',
      'Helped migrate the customer-experience platform, a ~50,000-line JavaScript monolith, to micro-frontends with Module Federation, GraphQL BFFs and NestJS microservices on OpenShift, without service interruption. Proposed and built the first shared state between micro-frontends, keeping customer data out of URLs and browser storage.',
      'One of two engineers in charge of off-hours production releases in three countries, with the team lead: rollbacks, hotfixes and post-release stability checks on OpenShift.',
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
    title: 'Freelance Developer & Programming Tutor',
    company: 'Self-employed',
    company_url: null,
    range: 'February 2020 – May 2021',
    duties: [
      'Delivered freelance web development projects for independent clients, from requirements to deployment.',
      'Taught private lessons in Algorithms and Data Structures I & II to university students.',
    ],
  },
  {
    title: 'Backend Developer',
    company: 'Exisoft S.A.',
    company_url: 'https://exisoft.com.ar/',
    range: 'May 2019 – December 2019',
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
    tech: ['Node + TS', 'Electron', 'Android', 'Claude Agent SDK', 'MCP', 'RAG', 'Ollama', 'Whisper', 'Tailscale'],
    description:
      `A self-hosted AI agent living on its own Linux tower with two RTX 3090s. It runs there as a long-lived service,
       with a persistent, encrypted memory, custom MCP tools and an encrypted secrets vault, and recalls past work
       through a RAG pipeline with local embeddings and semantic search. You reach it from an Electron desktop client
       on the PC, with a live view of the tower's screen, or from a native Android app built on the tower that
       connects over Tailscale from anywhere, with voice notes transcribed by a local Whisper model.`,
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
    title: 'Local LLM Fine-Tuning',
    github: null,
    external: null,
    tech: ['Python', 'LoRA / PEFT', 'ExLlamaV3', 'Gemma', 'CUDA'],
    description: 'LoRA fine-tuning of a 31B open-weights model (Gemma) on curated conversational data, with custom evaluation sets to compare versions and self-hosted inference on two RTX 3090 GPUs.',
  },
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
