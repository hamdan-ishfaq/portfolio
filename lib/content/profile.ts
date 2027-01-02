import type { Locale } from '@/lib/i18n';
import type { Project, TimelineEvent, TechStackItem, TechCategory } from '@/types';

/**
 * Single source of truth for all portfolio section content.
 *
 * Every user-facing sentence lives here, in both languages. German values are
 * first-drafts and must be proofread — they are marked with TODO(review DE).
 * Unknown facts are marked TODO(confirm) / TODO(link) and must not be invented.
 */

export type L10n = { en: string; de: string };
export type L10nList = { en: string[]; de: string[] };
export type L10nNullable = L10n | null;

/* ───────────────────────────── Profile ───────────────────────────── */

export type ExperienceItem = {
  id: string;
  title: L10n;
  organization: string;
  location: L10nNullable;
  dateRange: L10n;
  startDate: string | null;
  endDate: string | null;
  isPresent: boolean;
  type: 'corporate' | 'academic' | 'achievement';
  /** What was done, in one sentence; set large. */
  summary: L10n;
  bullets: L10nList;
  tools: string[];
  /** Public work that belongs to this role. */
  project?: string;
};

export type CapabilityGroup = {
  id: string;
  title: L10n;
  /** Optional short gloss; omitted rather than invented. */
  context?: L10n;
  /** Skill names / proper nouns — language-neutral. */
  items: string[];
};

export type CredentialTier = 'official' | 'specialization' | 'certificate' | 'coursework';

export type CredentialItem = {
  id: string;
  tier: CredentialTier;
  title: string;
  issuer: string;
  credentialType: L10n;
  issued: L10nNullable;
  /** null → TODO(link): render without a link. */
  verifyUrl: string | null;
  skills: string[];
  /** Material Symbols icon name. */
  icon: string;
};

export type CoverImage = {
  /** Path under /public. A JPEG share copy with the same name sits in /public/projects/og/. */
  src: string;
  width: number;
  height: number;
  alt: L10n;
  caption: L10n;
};

export type CaseStudyData = {
  id: string;
  slug: string;
  title: string;
  /** One plain sentence for the home page list. */
  line: L10n;
  /** The home page paragraph of the projects shown in full. */
  pitch?: L10n;
  /** What it does, in one sentence. Opens the case study and describes the page to search engines. */
  short: L10n;
  /** The write-up, in sections that start with `## `. */
  full: L10n;
  /** Team, status: what a reader should know before the claims. */
  standing: L10n;
  /** The files behind the numbers. */
  proof?: { label: L10n; href: string }[];
  /** The figure that shows the result, drawn from the project's own data. */
  figure?: 'clauses' | 'loads' | 'matches' | 'retrieval';
  tech: TechStackItem[];
  githubRepo: string | null;
  liveDemoUrl: string | null;
  /** The picture under the header: a screenshot of the project, or a diagram of how it works. */
  coverImage: CoverImage | null;
  /** A real screen recording under /public, with a still from it as the poster. */
  video?: { src: string; poster: string; caption: L10n };
  tier: 0 | 1 | 2 | 3;
  order: number;
  featured: boolean;
  published: boolean;
  isOngoing: boolean;
  projectStatus: 'active' | 'completed' | 'archived';
  projectStartDate: string | null;
  projectEndDate: string | null;
};

const tech = (tag: string, category: TechCategory): TechStackItem => ({ tag, category });

/** When the text or images here last changed. The sitemap reports it; update it with the content. */
export const CONTENT_UPDATED = '2027-01-02';

export const PROFILE = {
  name: 'Muhammad Hamdan Ishfaq',
  hero: {
    statement: {
      en: "I build data pipelines and local AI systems. BS Data Science, NUST. I'm looking for remote data or AI engineering roles.",
      de: 'Ich baue Datenpipelines und lokale KI-Systeme. BS Data Science, NUST. Ich suche Remote-Stellen im Data oder AI Engineering.', // TODO(review DE)
    },
  },
  about: {
    title: { en: 'About', de: 'Über mich' },
    /** The about page, after the statement. */
    paragraphs: {
      en: [
        "I'm currently a part-time Data Engineer at Victreat Health Tech, working on ETL pipelines, data cleaning and pipeline reliability. Before that I was a contract AI Engineer at ASCEND Tower (agent workflows, reinforcement learning, digital twins), built a gateway at NUST that places machine learning jobs by free GPU memory, and worked on an edge-AI vehicle-inspection system on NVIDIA Jetson at NexPred.",
        "At Fauji Fertilizer Company I analysed ten years of urea and DAP sales to support demand planning. I'm available remotely, with flexible hours for US time zones.",
      ],
      de: [
        'Derzeit bin ich Data Engineer in Teilzeit bei Victreat Health Tech und arbeite an ETL-Pipelines, Datenbereinigung und Pipeline-Zuverlässigkeit. Davor war ich AI Engineer auf Vertragsbasis bei ASCEND Tower (Agenten-Workflows, Reinforcement Learning, digitale Zwillinge), habe an der NUST ein Gateway gebaut, das Machine-Learning-Jobs nach freiem GPU-Speicher verteilt, und bei NexPred an einem Edge-AI-System zur Fahrzeuginspektion auf NVIDIA Jetson gearbeitet.', // TODO(review DE)
        'Bei Fauji Fertilizer Company habe ich zehn Jahre Harnstoff- und DAP-Absatzdaten analysiert, um die Bedarfsplanung zu unterstützen. Ich bin remote verfügbar, mit flexiblen Zeiten für US-Zeitzonen.', // TODO(review DE)
      ],
    },
    /** The home page paragraph, and the opening of the about page. */
    statement: {
      en: 'BS Data Science, NUST, Islamabad. My own projects include a legal research assistant that runs on one laptop GPU, and I publish its failed runs too.',
      de: 'BS Data Science, NUST, Islamabad. Zu meinen eigenen Projekten gehört ein Rechtsrecherche-Assistent, der auf einer Laptop-GPU läuft. Auch seine gescheiterten Läufe veröffentliche ich.', // TODO(review DE)
    },
    /** Tools by area, each beside the work that used them. */
    core: [
      {
        label: { en: 'Data', de: 'Daten' },
        tools: 'Python, SQL, PySpark, dbt, DuckDB, PostgreSQL, Redis, Celery, Apache Airflow',
        used: [
          { label: 'DocFlow', href: '/projects/docflow' },
          { label: 'NUST', href: '/#role-nust-ai-infra' },
          { label: 'TALASH', href: '/projects/talash' },
        ],
      },
      {
        label: { en: 'Backend', de: 'Backend' },
        tools: 'FastAPI, Django REST, Docker',
        used: [
          { label: 'NUST', href: '/#role-nust-ai-infra' },
          { label: 'TALASH', href: '/projects/talash' },
          { label: 'HaulRank', href: '/projects/haulrank' },
        ],
      },
      {
        label: { en: 'Local AI', de: 'Lokale KI' },
        tools: 'LLM inference, RAG, MCP servers',
        used: [
          { label: 'JurisGuard V2', href: '/projects/jurisguard-v2' },
          { label: 'HERMES', href: '/projects/hermes' },
        ],
      },
      {
        label: { en: 'Computer vision', de: 'Computer Vision' },
        tools: 'YOLOv8, NVIDIA DeepStream, NVIDIA Jetson',
        used: [{ label: 'NexPred', href: '/#role-nexpred-ai' }],
      },
      {
        label: { en: 'Analytics', de: 'Analyse' },
        tools: 'Power BI, Plotly Dash',
        used: [{ label: 'FFC', href: '/#role-ffc-ict' }],
      },
      {
        label: { en: 'SAP', de: 'SAP' },
        tools: 'S/4HANA, SAP Learning badges',
        used: [{ label: 'FFC', href: '/#role-ffc-ict' }],
      },
    ],
    /** What a recruiter checks first; shown beside the name and on the about page. */
    facts: [
      {
        label: { en: 'Now', de: 'Aktuell' },
        value: {
          en: 'Data Engineer, Victreat Health Tech',
          de: 'Data Engineer, Victreat Health Tech',
        },
      },
      {
        label: { en: 'Degree', de: 'Studium' },
        value: { en: 'BS Data Science, NUST', de: 'BS Data Science, NUST' },
      },
      {
        label: { en: 'Based in', de: 'Standort' },
        value: { en: 'Islamabad, Pakistan', de: 'Islamabad, Pakistan' },
      },
      {
        label: { en: 'Hours', de: 'Arbeitszeit' },
        value: {
          en: 'Remote, flexible for US time zones',
          de: 'Remote, flexibel für US-Zeitzonen',
        },
      },
    ],
  },
  experience: {
    title: { en: 'Experience', de: 'Erfahrung' },
    lead: {
      en: 'Five roles since April 2026, alongside my degree.',
      de: 'Fünf Stationen seit April 2026, neben dem Studium.', // TODO(review DE)
    },
    items: [
      {
        id: 'victreat',
        title: { en: 'Data Engineer (part-time)', de: 'Data Engineer (Teilzeit)' }, // TODO(review DE)
        organization: 'Victreat Health Tech',
        location: { en: 'Islamabad, Pakistan', de: 'Islamabad, Pakistan' },
        dateRange: { en: 'Dec 2026 to now', de: 'Seit Dez. 2026' },
        startDate: '2026-12-01',
        endDate: null,
        isPresent: true,
        type: 'corporate',
        summary: {
          en: 'Building ETL pipelines that clean data from different sources and combine it.',
          de: 'Ich baue ETL-Pipelines, die Daten aus verschiedenen Quellen bereinigen und zusammenführen.', // TODO(review DE)
        },
        bullets: { en: [], de: [] },
        tools: ['ETL', 'data cleaning'],
      },
      {
        id: 'ascend-tower',
        title: { en: 'AI Engineer (contract)', de: 'AI Engineer (Vertrag)' },
        organization: 'ASCEND Tower',
        location: { en: 'Islamabad, Pakistan', de: 'Islamabad, Pakistan' },
        dateRange: { en: 'Sep to Dec 2026', de: 'Sep. bis Dez. 2026' },
        startDate: '2026-09-01',
        endDate: '2026-12-31',
        isPresent: false,
        type: 'corporate',
        summary: {
          en: 'Built agent workflows for a proprietary AI engineering platform.',
          de: 'Agenten-Workflows für eine proprietäre KI-Engineering-Plattform gebaut.', // TODO(review DE)
        },
        bullets: {
          en: [
            'Worked on reinforcement learning policies that help autonomous agents coordinate and make decisions.',
            "Contributed to the platform's early architecture, its digital twin and its 3D environment models.",
          ],
          de: [
            'An Reinforcement-Learning-Strategien gearbeitet, mit denen sich autonome Agenten abstimmen und Entscheidungen treffen.',
            'Zur frühen Architektur der Plattform, zu ihrem digitalen Zwilling und ihren 3D-Umgebungsmodellen beigetragen.',
          ],
        },
        tools: [
          'Agent workflows',
          'reinforcement learning',
          'multi-agent systems',
          'digital twins',
        ],
      },
      {
        id: 'nust-ai-infra',
        title: { en: 'AI Infrastructure Engineer Intern', de: 'AI Infrastructure Engineer Intern' },
        organization: 'National University of Sciences and Technology (NUST)',
        location: { en: 'Islamabad, Pakistan', de: 'Islamabad, Pakistan' },
        dateRange: { en: 'Aug to Sep 2026', de: 'Aug. bis Sep. 2026' },
        startDate: '2026-08-01',
        endDate: '2026-09-30',
        isPresent: false,
        type: 'corporate',
        summary: {
          en: 'Built a gateway that sends each machine learning job to a GPU with memory free.',
          de: 'Ein Gateway gebaut, das jeden Machine-Learning-Job an eine GPU mit freiem Speicher schickt.', // TODO(review DE)
        },
        bullets: {
          en: [
            'Designed the router and an asynchronous FastAPI gateway that place jobs by the GPU memory free at that moment, with no fixed assignment.',
            'Built it for three shared GPU PCs in the lab.',
          ],
          de: [
            'Router und asynchrones FastAPI-Gateway entworfen, die Jobs nach dem gerade freien GPU-Speicher verteilen, ohne feste Zuordnung.',
            'Gebaut für drei gemeinsam genutzte GPU-PCs im Labor.',
          ],
        },
        tools: ['FastAPI', 'Redis', 'PostgreSQL', 'Celery', 'Apache Airflow'],
      },
      {
        id: 'ffc-ict',
        title: {
          en: 'ICT Intern, SAP and Data Analytics',
          de: 'ICT-Praktikant, SAP und Datenanalyse',
        },
        organization: 'Fauji Fertilizer Company (FFC)',
        location: { en: 'Lahore, Pakistan', de: 'Lahore, Pakistan' },
        dateRange: { en: 'Jun to Jul 2026', de: 'Jun. bis Jul. 2026' },
        startDate: '2026-06-01',
        endDate: '2026-07-31',
        isPresent: false,
        type: 'corporate',
        summary: {
          en: 'Analysed ten years of urea and DAP sales to recommend how regional warehouses should be stocked.',
          de: 'Zehn Jahre Harnstoff- und DAP-Absatz analysiert und daraus Empfehlungen für die Bestückung regionaler Lager abgeleitet.', // TODO(review DE)
        },
        bullets: {
          en: [
            'Built the market dashboard, and ran a small experiment in forecasting which regions and periods will peak.',
            'Diagnosed delivery blocks and checked master data in a live SAP S/4HANA system, and compiled a 14-document knowledge base for onboarding.',
          ],
          de: [
            'Das Markt-Dashboard gebaut, dazu ein kleines Experiment zur Vorhersage, welche Regionen und Zeiträume Spitzen erreichen.',
            'In einem produktiven SAP-S/4HANA-System Liefersperren untersucht und Stammdaten geprüft sowie eine Wissensbasis aus 14 Dokumenten für die Einarbeitung zusammengestellt.',
          ],
        },
        tools: ['Power BI', 'Plotly Dash', 'SAP S/4HANA'],
        project: 'ffc-demand-analysis',
      },
      {
        id: 'nexpred-ai',
        title: { en: 'Applied AI Engineer Intern', de: 'Applied AI Engineer Intern' },
        organization: 'NexPred Solutions',
        location: { en: 'Lahore, Pakistan (remote)', de: 'Lahore, Pakistan (remote)' },
        dateRange: { en: 'Apr to May 2026', de: 'Apr. bis Mai 2026' },
        startDate: '2026-04-01',
        endDate: '2026-05-31',
        isPresent: false,
        type: 'corporate',
        summary: {
          en: 'Worked on a camera system that inspects vehicles, from camera input to a prediction for each wheel.',
          de: 'An einem Kamerasystem zur Fahrzeuginspektion gearbeitet, vom Kamerabild bis zur Vorhersage für jedes Rad.', // TODO(review DE)
        },
        bullets: {
          en: ['Worked on detecting wheel-nut status and confirming red indicators.'],
          de: [
            'An der Erkennung des Radmutternstatus und der Bestätigung roter Indikatoren gearbeitet.',
          ],
        },
        tools: ['YOLOv8', 'NVIDIA Jetson', 'NVIDIA DeepStream'],
      },
    ] satisfies ExperienceItem[],
  },
  capabilities: {
    title: { en: 'Skills', de: 'Kenntnisse' },
    lead: {
      en: 'AI systems, data engineering, AI infrastructure, computer vision and supply chain analytics.',
      de: 'KI-Systeme, Data Engineering, KI-Infrastruktur, Computer Vision und Supply-Chain-Analytik.', // TODO(review DE)
    },
    aria: { en: 'Capabilities', de: 'Kompetenzen' },
    groups: [
      {
        id: 'ai',
        title: { en: 'AI Systems', de: 'KI-Systeme' }, // TODO(review DE)
        items: [
          'Agentic workflows (LangGraph)',
          'RAG and GraphRAG',
          'MCP servers',
          'LLM tool-calling',
          'RAGAS and benchmark evaluation',
          'Reinforcement learning',
          'Multi-agent systems',
        ],
      },
      {
        id: 'data',
        title: { en: 'Data Engineering', de: 'Data Engineering' },
        items: [
          'ETL pipelines',
          'dbt',
          'DuckDB',
          'Data cleaning',
          'Python',
          'SQL',
          'PostgreSQL (pgvector)',
          'Redis',
          'Apache Airflow',
          'Celery',
        ],
      },
      {
        id: 'infra',
        title: { en: 'AI Infrastructure and Backend', de: 'KI-Infrastruktur und Backend' }, // TODO(review DE)
        items: [
          'On-premise LLM inference',
          'NVIDIA CUDA',
          'GPU resource management',
          'FastAPI',
          'Django REST',
          'Docker',
        ],
      },
      {
        id: 'cv',
        title: { en: 'Computer Vision and Edge AI', de: 'Computer Vision und Edge AI' }, // TODO(review DE)
        items: ['YOLOv8', 'NVIDIA Jetson', 'NVIDIA DeepStream', 'NLP'],
      },
      {
        id: 'scm',
        title: { en: 'Supply Chain Analytics', de: 'Supply-Chain-Analytik' }, // TODO(review DE)
        items: [
          'demand analysis and forecasting',
          'sales and seasonality analysis',
          'optimisation (OR-Tools)',
          'dashboards (Plotly Dash, Power BI)',
        ],
      },
    ] satisfies CapabilityGroup[],
  },
  credentials: {
    title: { en: 'Credentials', de: 'Nachweise' },
    lead: {
      en: 'SAP Learning course badges, then specializations and verified coursework.',
      de: 'SAP-Lernkurs-Badges, danach Spezialisierungen und verifizierte Kursarbeit.', // TODO(review DE)
    },
    aria: {
      en: 'Credentials and professional development',
      de: 'Nachweise und berufliche Weiterbildung', // TODO(review DE)
    },
    tier1: { en: 'Official credentials', de: 'Offizielle Nachweise' },
    tier2: { en: 'Professional development', de: 'Berufliche Weiterbildung' }, // TODO(review DE)
    tier2Hint: { en: 'Verified coursework', de: 'Verifizierte Kursarbeit' }, // TODO(review DE)
    tier3: { en: 'Coursework', de: 'Kursarbeit' }, // TODO(review DE)
    items: [
      {
        id: 'sap-s4-sourcing-procurement',
        tier: 'official',
        title: 'Business Processes in SAP S/4HANA Sourcing and Procurement',
        issuer: 'SAP',
        credentialType: { en: 'SAP Learning course badge', de: 'SAP-Lernkurs-Badge' }, // TODO(review DE)
        issued: { en: 'Aug 2026', de: 'Aug. 2026' },
        verifyUrl: 'https://badger.learning.sap.com/verify/xivim-sacul-nopig-tilyt-vycaf',
        skills: ['SAP MM', 'SAP ERP', 'Procurement'],
        icon: 'verified',
      },
      {
        id: 'sap-basic-erp-processes',
        tier: 'official',
        title: 'Executing Basic ERP Processes with SAP S/4HANA',
        issuer: 'SAP',
        credentialType: { en: 'SAP Learning course badge', de: 'SAP-Lernkurs-Badge' }, // TODO(review DE)
        // TODO(confirm): issue date not supplied.
        issued: null,
        // TODO(link): badge URL not supplied.
        verifyUrl: null,
        skills: ['SAP S/4HANA', 'ERP'],
        icon: 'verified',
      },
      {
        id: 'sap-cross-application-processes',
        tier: 'official',
        title: 'Configuring Cross-Application Processes in SAP S/4HANA (Advanced)',
        issuer: 'SAP',
        credentialType: { en: 'SAP Learning course badge', de: 'SAP-Lernkurs-Badge' }, // TODO(review DE)
        // TODO(confirm): issue date not supplied.
        issued: null,
        // TODO(link): badge URL not supplied.
        verifyUrl: null,
        skills: ['SAP S/4HANA', 'Process Configuration'],
        icon: 'verified',
      },
      {
        id: 'sap-sales-essentials',
        tier: 'official',
        title: 'Sales Essentials',
        issuer: 'SAP',
        credentialType: { en: 'SAP Learning course badge', de: 'SAP-Lernkurs-Badge' }, // TODO(review DE)
        // TODO(confirm): issue date not supplied.
        issued: null,
        // TODO(link): badge URL not supplied.
        verifyUrl: null,
        skills: ['SAP SD', 'Sales'],
        icon: 'verified',
      },
      {
        id: 'deeplearning-ml',
        tier: 'specialization',
        title: 'Machine Learning',
        issuer: 'DeepLearning.AI',
        credentialType: { en: 'Specialization', de: 'Spezialisierung' }, // TODO(review DE)
        issued: { en: 'Sep 2024', de: 'Sep. 2024' },
        verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/F6TL2KKA0WDH',
        skills: ['Machine Learning', 'Python'],
        icon: 'model_training',
      },
      {
        id: 'google-data-analytics',
        tier: 'certificate',
        title: 'Google Data Analytics',
        issuer: 'Coursera',
        credentialType: { en: 'Professional Certificate', de: 'Berufszertifikat' }, // TODO(review DE)
        issued: { en: 'Apr 2024', de: 'Apr. 2024' },
        verifyUrl:
          'https://www.coursera.org/account/accomplishments/professional-cert/QBW3MRQWDYFH',
        skills: ['R', 'Data Analysis'],
        icon: 'analytics',
      },
      {
        id: 'alison-scm-intro',
        tier: 'coursework',
        title: 'An Introduction to Supply Chain Management',
        issuer: 'Alison',
        credentialType: { en: 'Course', de: 'Kurs' },
        issued: null,
        verifyUrl: 'https://alison.com/verify/9b04ff8818',
        skills: ['Supply Chain'],
        icon: 'local_shipping',
      },
      {
        id: 'alison-sourcing-procurement',
        tier: 'coursework',
        title: 'Effective Practices for Sourcing, Purchasing & Procurement',
        issuer: 'Alison',
        credentialType: { en: 'Course', de: 'Kurs' },
        issued: null,
        verifyUrl: 'https://alison.com/verify/2a0316a211',
        skills: ['Procurement'],
        icon: 'shopping_cart',
      },
    ] satisfies CredentialItem[],
  },
  caseStudies: {
    title: { en: 'Projects', de: 'Projekte' },
    items: [
      {
        // TODO(review DE)
        id: 'case-docflow',
        slug: 'docflow',
        title: 'DocFlow',
        line: {
          en: 'Shows which of 251,734 real purchase order items went wrong.',
          de: 'Zeigt, bei welchen von 251.734 echten Bestellpositionen es gehakt hat.',
        },
        pitch: {
          en: 'When a company buys something, the order, the delivery and the invoice should agree. DocFlow rebuilds 1.6 million real purchasing events into clean tables and gives every order item one status, with the events that explain it.',
          de: 'Beim Einkauf sollten Bestellung, Lieferung und Rechnung zusammenpassen. DocFlow baut 1,6 Millionen echte Einkaufsereignisse zu sauberen Tabellen um und gibt jeder Bestellposition einen Status, samt den Ereignissen, die ihn erklären.',
        },
        short: {
          en: 'Rebuilds a real purchasing log into clean tables and shows where orders, deliveries and invoices disagree.',
          de: 'Baut ein echtes Einkaufsprotokoll zu sauberen Tabellen um und zeigt, wo Bestellung, Lieferung und Rechnung nicht zusammenpassen.',
        },
        standing: {
          en: 'My own study on public data, without a client.',
          de: 'Eigene Studie mit öffentlichen Daten, ohne Auftraggeber.',
        },
        full: {
          en: "## The problem\n\nA company pays an invoice when it agrees with the order and the delivery. When it doesn't, someone has to look into it. The events that explain why are spread over a long log.\n\n## How it works\n\nThe data is the public BPI Challenge 2019 log from a real, anonymised company: 1,595,923 events for 251,734 order items. DocFlow streams it into DuckDB and uses dbt to rebuild it as tables shaped like SAP's. Python rules then give each item one status and keep the ids of the events behind it. A read-only API and an Excel export serve the results.\n\n## The decision\n\nI first wrote a rule that flagged invoices above the order value. It found 102 items. When I checked them, the logged value turned out to be per delivery, not per order, so the invoices were normal. I removed the rule and wrote down why.\n\n## The evidence\n\nOf the items that were invoiced and resolved, 78.3% matched the first time. Another 39,741 items were blocked and later released. Blocked invoices took a median of 50.8 days to clear, against 38.8 for matched ones. That is an association, not proof that the block caused the delay.\n\n654 items were paid before the goods arrived. In 5,149 items the same person placed the order and recorded the delivery, and 3,693 had an invoice dated before their order was created.\n\n## The same rules on Spark\n\nI wrote the rules a second time in PySpark, for a history that no longer fits on one machine. A check compares both versions column by column. They agree on all 251,734 items.\n\n## The web app\n\nA work queue shows the order items with a problem, the events that prove it and a next step. An AI agent can look things up and propose an action. A person approves it, and every action is simulated.\n\nIn the first version the model wrote its own sentences and cited events. In a live test it cited real events for two false claims. Now code writes every fact, and the model only chooses which ones answer the question.\n\n## Connected to NEXUS\n\nA supplier who asks why an invoice is unpaid writes to an inbox. NEXUS, my support inbox project, can look the order up here through MCP. It gets dates and facts, never an action, and only if the supplier number and the order belong together. That is a check for mistakes, not a login.\n\n## Moving to a new system\n\nA company changing its SAP system has to carry its unfinished business along. I took 1 January 2019 as the switch date and counted what was open:\n\n| Still open on that day | Order items |\n| --- | --- |\n| Invoice posted, not paid | 36,176 |\n| Ordered, not delivered | 15,119 |\n| Delivered, no invoice | 14,938 |\n\nAnother 3,013 had gone quiet and could be closed before the move.\n\n## Limits\n\nI haven't measured how often the rules are right. A sample of 200 items is set aside to be labelled by hand. The tables are shaped like SAP's, but no SAP system was involved.",
          de: '## Das Problem\n\nEin Unternehmen bezahlt eine Rechnung, wenn sie zu Bestellung und Lieferung passt. Passt sie nicht, muss jemand nachsehen. Die Ereignisse, die den Grund zeigen, verteilen sich über ein langes Protokoll.\n\n## So funktioniert es\n\nDie Daten stammen aus dem öffentlichen Protokoll der BPI Challenge 2019, von einem echten, anonymisierten Unternehmen: 1.595.923 Ereignisse zu 251.734 Bestellpositionen. DocFlow lädt sie in DuckDB und baut sie mit dbt zu Tabellen in SAP-Form um. Python-Regeln geben dann jeder Position einen Status und speichern die Ereignisse dahinter. Eine API mit reinem Lesezugriff und ein Excel-Export liefern die Ergebnisse.\n\n## Die Entscheidung\n\nZuerst gab es eine Regel für Rechnungen über dem Bestellwert. Sie fand 102 Positionen. Bei der Prüfung zeigte sich, dass der protokollierte Wert pro Lieferung gilt und nicht pro Bestellung. Die Rechnungen waren also normal. Ich habe die Regel entfernt und den Grund festgehalten.\n\n## Die Belege\n\nVon den abgerechneten und abgeschlossenen Positionen passten 78,3 % beim ersten Mal. Weitere 39.741 wurden gesperrt und später freigegeben. Gesperrte Rechnungen brauchten im Median 50,8 Tage bis zum Ausgleich, passende 38,8. Das ist ein Zusammenhang und kein Beweis, dass die Sperre die Verzögerung verursacht hat.\n\n654 Positionen wurden bezahlt, bevor die Ware da war. Bei 5.149 hat dieselbe Person bestellt und die Lieferung gebucht, bei 3.693 war die Rechnung älter als die Bestellung.\n\n## Dieselben Regeln auf Spark\n\nIch habe die Regeln ein zweites Mal in PySpark geschrieben, für Protokolle, die nicht mehr auf einen Rechner passen. Eine Prüfung vergleicht beide Versionen Spalte für Spalte. Sie stimmen bei allen 251.734 Positionen überein.\n\n## Die Web-App\n\nEine Arbeitsliste zeigt die Positionen mit einem Problem, die Ereignisse, die es belegen, und einen nächsten Schritt. Ein KI-Agent kann nachschlagen und eine Aktion vorschlagen. Ein Mensch gibt sie frei, und jede Aktion ist simuliert.\n\nIn der ersten Version schrieb das Modell eigene Sätze und nannte Ereignisse als Beleg. In einem Live-Test belegte es zwei falsche Aussagen mit echten Ereignissen. Jetzt schreibt der Code jede Tatsache, und das Modell wählt nur aus, welche die Frage beantworten.\n\n## Verbunden mit NEXUS\n\nWer wissen will, warum eine Rechnung offen ist, schreibt an ein Postfach. NEXUS, mein Projekt für ein Support-Postfach, kann die Bestellung hier über MCP nachschlagen. Es bekommt Daten und Fakten, nie eine Aktion, und nur wenn Lieferantennummer und Bestellung zusammengehören. Das fängt Fehler ab, ist aber keine Anmeldung.\n\n## Umzug in ein neues System\n\nWer sein SAP-System wechselt, muss offene Vorgänge mitnehmen. Als Stichtag habe ich den 1. Januar 2019 genommen und gezählt, was offen war:\n\n| An diesem Tag noch offen | Bestellpositionen |\n| --- | --- |\n| Rechnung gebucht, nicht bezahlt | 36.176 |\n| Bestellt, nicht geliefert | 15.119 |\n| Geliefert, keine Rechnung | 14.938 |\n\nWeitere 3.013 ruhten seit Längerem und ließen sich vor dem Umzug schließen.\n\n## Grenzen\n\nWie oft die Regeln richtig liegen, habe ich noch nicht gemessen. Eine Stichprobe von 200 Positionen liegt zum Labeln von Hand bereit. Die Tabellen haben SAP-Form, ein SAP-System war nicht beteiligt.',
        },
        figure: 'matches',
        tech: [
          tech('Python', 'language'),
          tech('SQL', 'language'),
          tech('dbt', 'tool'),
          tech('DuckDB', 'database'),
          tech('PySpark', 'framework'),
          tech('FastAPI', 'framework'),
          tech('Next.js', 'framework'),
          tech('TypeScript', 'language'),
        ],
        githubRepo: 'https://github.com/hamdan-ishfaq/docflow',
        liveDemoUrl: 'https://docflow-jade-theta.vercel.app/',
        coverImage: {
          src: '/projects/docflow.webp',
          width: 1600,
          height: 1075,
          alt: {
            en: 'DocFlow screen listing the logged events for one blocked invoice, from order to payment, with the proof marked',
            de: 'DocFlow-Ansicht mit den protokollierten Ereignissen einer gesperrten Rechnung, von der Bestellung bis zur Zahlung, mit markiertem Beleg', // TODO(review DE)
          },
          caption: {
            en: 'One blocked invoice from the public log, event by event.',
            de: 'Eine gesperrte Rechnung aus dem öffentlichen Protokoll, Ereignis für Ereignis.', // TODO(review DE)
          },
        },
        tier: 0,
        order: 1,
        featured: true,
        published: true,
        isOngoing: false,
        projectStatus: 'completed',
        projectStartDate: null,
        projectEndDate: null,
      },
      {
        // Hidden until both co-authors have agreed in writing: it is graded coursework.
        // TODO(review DE)
        id: 'case-route-planner',
        slug: 'route-planner',
        title: 'Route Planner',
        line: {
          en: "Plans parcel routes 4.9% shorter than the real drivers' order, on 300 Amazon routes. University project in a team of three.",
          de: 'Plant Paketrouten, die 4,9 % kürzer sind als die Reihenfolge der Fahrer, auf 300 Amazon-Routen. Uniprojekt zu dritt.',
        },
        short: {
          en: 'Plans delivery routes within van capacity, time windows and working hours.',
          de: 'Plant Lieferrouten unter Beachtung von Ladevolumen, Zeitfenstern und Arbeitszeit.',
        },
        standing: {
          en: 'University project in a team of three. I later added the planning site.',
          de: 'Uniprojekt zu dritt. Die Planungsseite habe ich später ergänzt.',
        },
        full: {
          en: "## How it works\n\nThe solver builds routes, then improves them with local search and exact reordering of short stretches. A separate checker confirms every plan. It is plain Python and also runs in the browser.\n\n## The evidence\n\nOn 300 single routes from Amazon's public 2021 data, plans were 4.9% shorter than the drivers' own order, about 24 minutes a van. On 40 days with several vans they were 5.6% shorter. On 30 single routes the result was level with PyVRP, an established solver.\n\n## Limits\n\nWe aimed for 10% and missed it. All times are modelled from average travel times, without live traffic or breaks. The data is licensed for non-commercial use.",
          de: '## So funktioniert es\n\nDer Solver baut Routen und verbessert sie dann mit lokaler Suche und exakter Neuordnung kurzer Abschnitte. Ein getrennter Prüfer bestätigt jeden Plan. Alles ist reines Python und läuft auch im Browser.\n\n## Die Belege\n\nAuf 300 Einzelrouten aus Amazons öffentlichen Daten von 2021 waren die Pläne 4,9 % kürzer als die Reihenfolge der Fahrer, rund 24 Minuten pro Wagen. An 40 Tagen mit mehreren Wagen waren es 5,6 %. Auf 30 Einzelrouten lag das Ergebnis gleichauf mit PyVRP, einem etablierten Solver.\n\n## Grenzen\n\nDas Ziel von 10 % haben wir verfehlt. Alle Zeiten sind aus durchschnittlichen Fahrzeiten berechnet, ohne Verkehr oder Pausen. Die Daten sind nur für nichtkommerzielle Nutzung lizenziert.',
        },
        tech: [
          tech('Python', 'language'),
          tech('JavaScript', 'language'),
          tech('MapLibre', 'tool'),
        ],
        githubRepo: null,
        liveDemoUrl: null,
        coverImage: null,
        tier: 1,
        order: 5,
        featured: true,
        published: false,
        isOngoing: false,
        projectStatus: 'completed',
        projectStartDate: null,
        projectEndDate: null,
      },
      {
        // TODO(review DE)
        id: 'case-wanderland',
        slug: 'wanderland',
        title: 'Wanderland',
        line: {
          en: 'A travel app for planning trips, splitting costs and chatting, also offline. I am the lead author.',
          de: 'Eine Reise-App für Planung, Kostenteilung und Chat, auch offline. Ich bin Hauptautor.',
        },
        short: {
          en: 'A travel app that plans trips, splits costs and keeps working without a connection.',
          de: 'Eine Reise-App, die Reisen plant, Kosten teilt und auch ohne Verbindung funktioniert.',
        },
        standing: {
          en: 'Android app, version 2.3. I am the lead author; an early version had a second contributor. The code is private.',
          de: 'Android-App, Version 2.3. Ich bin Hauptautor; an einer frühen Version hat eine zweite Person mitgearbeitet. Der Code ist privat.',
        },
        full: {
          en: "## How it works\n\nThe phone's own database is the source of truth, so every screen opens without a connection. Changes wait in a queue and go to Supabase when the network returns. Places, weather and exchange rates come from live services. A hosted language model drafts the itineraries.\n\n## The decision\n\nA chat message is saved on the phone before it is sent. Delivery can repeat a message, so the receiver drops copies by their id. Push notifications use the same id, so nothing shows twice.\n\n## Limits\n\nThe itineraries are a model's suggestions, and I haven't measured their quality. Chat runs over a public message broker without access control, so it isn't ready for private conversations.",
          de: '## So funktioniert es\n\nMaßgeblich ist die Datenbank auf dem Telefon, deshalb öffnet sich jeder Bildschirm ohne Verbindung. Änderungen warten in einer Schlange und gehen an Supabase, sobald wieder Netz da ist. Orte, Wetter und Wechselkurse kommen von Live-Diensten. Ein gehostetes Sprachmodell entwirft die Reisepläne.\n\n## Die Entscheidung\n\nEine Chatnachricht wird auf dem Telefon gespeichert, bevor sie gesendet wird. Nachrichten können doppelt ankommen, deshalb verwirft das empfangende Gerät Kopien anhand ihrer ID. Push-Mitteilungen nutzen dieselbe ID, sodass nichts doppelt erscheint.\n\n## Grenzen\n\nDie Reisepläne sind Vorschläge eines Modells, und ihre Qualität habe ich nicht gemessen. Der Chat läuft über einen öffentlichen Broker ohne Zugriffsschutz und eignet sich deshalb nicht für private Gespräche.',
        },
        tech: [
          tech('Flutter', 'framework'),
          tech('SQLite', 'database'),
          tech('Supabase', 'database'),
          tech('MQTT', 'tool'),
        ],
        githubRepo: null,
        liveDemoUrl: null,
        coverImage: {
          src: '/projects/wanderland.webp',
          width: 1280,
          height: 900,
          alt: {
            en: 'Three Wanderland phone screens: the trip planner, a day-by-day plan for Istanbul and a destination guide',
            de: 'Drei Wanderland-Bildschirme: Reiseplaner, Tagesplan für Istanbul und Reiseführer zum Ziel', // TODO(review DE)
          },
          caption: {
            en: 'The planner, an itinerary and a destination guide on the phone.',
            de: 'Planer, Reiseplan und Zielführer auf dem Telefon.', // TODO(review DE)
          },
        },
        tier: 1,
        order: 7,
        featured: true,
        published: true,
        isOngoing: false,
        projectStatus: 'completed',
        projectStartDate: null,
        projectEndDate: null,
      },
      {
        id: 'case-haulrank',
        slug: 'haulrank',
        title: 'HaulRank',
        line: {
          en: 'Shows a small trucking company which load to take, and why.',
          de: 'Zeigt einer kleinen Spedition, welche Fracht sie nehmen sollte und warum.', // TODO(review DE)
        },
        pitch: {
          en: 'Small carriers weigh pay, empty miles and legal driving hours. HaulRank ranks loads with plain Python, so the same inputs give the same order. A language model explains the result and has no part in the score.',
          de: 'Kleine Speditionen wägen Bezahlung, Leerkilometer und Lenkzeiten ab. HaulRank sortiert Frachten mit einfachem Python, sodass gleiche Eingaben dieselbe Reihenfolge ergeben. Ein Sprachmodell erklärt das Ergebnis und hat keinen Einfluss auf die Bewertung.', // TODO(review DE)
        },
        short: {
          en: 'Shows a small trucking company which load to take, and why.',
          de: 'Zeigt einer kleinen Spedition, welche Fracht sie nehmen sollte und warum.', // TODO(review DE)
        },
        standing: {
          en: 'Live demo on synthetic loads. No carrier has used it.',
          de: 'Live-Demo mit synthetischen Frachten. Bisher nutzt es keine Spedition.', // TODO(review DE)
        },
        full: {
          en: "## The problem\n\nThe best-paid load can be a poor choice. The truck may have to drive hundreds of miles empty to collect it, or the driver may run out of legal hours. A dispatcher at a small carrier has to weigh all of this quickly.\n\n## The decision\n\nI kept the language model out of the ranking. A dispatcher needs to see why one load beats another, and asking twice should give the same answer. The cost is flexibility: the system only considers the factors I wrote into it.\n\n## How it works\n\nHaulRank first removes loads the truck can't carry or the driver can't finish within legal hours. It scores the rest on pay, empty miles and preferred destinations, and looks for a return load. With several trucks it uses OR-Tools to match trucks to loads.\n\nThe model turns a typed request into search filters and describes the results. In the copilot, if it names a load that isn't in the results, the app replaces its text with a plain template.\n\n## The evidence\n\nIn the demo data, the Dallas truck's top-ranked single load earns about $114 an hour after fuel. The best single load by the hour earns about $129. Taking a load to Houston and another back earns about $188. I planted that pair in the demo data to test the search.\n\n## Planning a whole fleet\n\nThe fleet plan used to add up scores that were scaled for each truck on its own. I put them on one scale and compared both versions on 2,000 made-up fleets. Estimated earnings rose by 0.4%: 506 plans improved, 301 got worse and the rest stayed the same.\n\n## Where is my load?\n\nNEXUS, my support inbox project, can answer this through MCP. The customer needs a tracking code, because load numbers can be guessed. The answer leaves out driver details, pay and the exact position.\n\n## What didn't work\n\nAn audit of the first version, on 12 July 2026, concluded it wasn't ready to publish. Any user could edit any load, and two trucks could be accepted for the same job. I restricted editing and added a database rule that allows one active truck per load. The audit and the fixes are in the repo.\n\n## Limits\n\nThe loads are synthetic. The app checks load numbers in the model's text, but not dollar amounts.",
          de: '## Das Problem\n\nDie bestbezahlte Fracht kann eine schlechte Wahl sein. Vielleicht fährt der Lkw Hunderte Meilen leer dorthin, oder dem Fahrer geht die erlaubte Lenkzeit aus. In der Disposition einer kleinen Spedition muss das alles schnell abgewogen werden.\n\n## Die Entscheidung\n\nDas Sprachmodell bleibt aus der Bewertung heraus. In der Disposition muss sichtbar sein, warum eine Fracht besser ist, und zweimal gefragt sollte dieselbe Antwort kommen. Der Preis ist Flexibilität: Das System berücksichtigt nur Faktoren, die ich eingebaut habe.\n\n## So funktioniert es\n\nHaulRank entfernt zuerst Frachten, die der Lkw nicht laden kann oder die nicht in die Lenkzeit passen. Den Rest bewertet es nach Bezahlung, Leerkilometern und bevorzugten Zielen und sucht eine Rückfracht. Bei mehreren Lkw ordnet es Fahrzeuge und Frachten mit OR-Tools zu.\n\nDas Modell übersetzt eine getippte Anfrage in Suchfilter und beschreibt die Ergebnisse. Nennt es im Copilot eine Fracht, die nicht in den Ergebnissen steht, ersetzt die App den Text durch eine einfache Vorlage.\n\n## Die Belege\n\nIn den Demodaten bringt die bestplatzierte Einzelfracht des Lkw in Dallas nach Kraftstoff rund 114 $ pro Stunde. Die beste Einzelfracht pro Stunde bringt rund 129 $. Eine Fracht nach Houston und eine zurück bringen rund 188 $. Dieses Paar habe ich in die Demodaten eingebaut, um die Suche zu testen.\n\n## Die ganze Flotte planen\n\nDer Flottenplan addierte früher Werte, die für jeden Lkw einzeln skaliert waren. Jetzt liegen sie auf einer gemeinsamen Skala. Auf 2.000 erfundenen Flotten stieg der geschätzte Ertrag um 0,4 %: 506 Pläne wurden besser, 301 schlechter, der Rest blieb gleich.\n\n## Wo ist meine Fracht?\n\nNEXUS, mein Projekt für ein Support-Postfach, kann das über MCP beantworten. Nötig ist ein Sendungscode, denn Frachtnummern lassen sich erraten. Die Antwort enthält keine Fahrerdaten, keine Preise und keine genaue Position.\n\n## Was nicht funktioniert hat\n\nEin Audit der ersten Version vom 12. Juli 2026 kam zu dem Schluss, dass sie nicht veröffentlicht werden sollte. Alle Nutzer konnten jede Fracht bearbeiten, und zwei Lkw konnten für denselben Auftrag angenommen werden. Ich habe die Bearbeitung eingeschränkt und eine Datenbankregel ergänzt, die nur einen aktiven Lkw pro Fracht erlaubt. Audit und Korrekturen liegen im Repository.\n\n## Grenzen\n\nDie Frachten sind synthetisch. Die App prüft Frachtnummern im Text des Modells, aber keine Dollarbeträge.', // TODO(review DE)
        },
        proof: [
          {
            label: { en: 'The audit', de: 'Das Audit' },
            href: 'https://github.com/hamdan-ishfaq/HAULRANK/blob/HEAD/docs/ADVERSARIAL_AUDIT.md',
          },
          {
            label: { en: 'The scoring code', de: 'Der Bewertungscode' },
            href: 'https://github.com/hamdan-ishfaq/HAULRANK/blob/HEAD/backend/apps/scoring/engine.py',
          },
        ],
        figure: 'loads',
        tech: [
          tech('Python', 'language'),
          tech('OR-Tools', 'tool'),
          tech('Django', 'framework'),
          tech('PostgreSQL', 'database'),
          tech('Redis', 'database'),
          tech('Docker', 'tool'),
        ],
        githubRepo: 'https://github.com/hamdan-ishfaq/HAULRANK',
        liveDemoUrl: 'https://haulrank.vercel.app/',
        coverImage: {
          src: '/projects/haulrank.webp',
          width: 1440,
          height: 808,
          alt: {
            en: 'HaulRank screen with loads ranked for one truck and a comparison of the top two',
            de: 'HaulRank-Ansicht mit einer Rangliste der Frachten für einen Lkw und einem Vergleich der besten zwei', // TODO(review DE)
          },
          caption: {
            en: 'Ranked loads in the demo, with sample data.',
            de: 'Rangliste der Frachten in der Demo, mit Beispieldaten.', // TODO(review DE)
          },
        },
        tier: 0,
        order: 2,
        featured: true,
        published: true,
        isOngoing: false,
        projectStatus: 'completed',
        projectStartDate: null,
        projectEndDate: null,
      },
      {
        id: 'case-ffc-demand-analysis',
        slug: 'ffc-demand-analysis',
        title: 'FFC Demand Analysis',
        line: {
          en: 'Ten years of fertilizer sales, analysed to plan warehouse stock. Internship work; the data is confidential.',
          de: 'Zehn Jahre Düngemittelabsatz, analysiert für die Lagerplanung. Praktikumsarbeit; die Daten sind vertraulich.', // TODO(review DE)
        },
        short: {
          en: 'Analysed ten years of fertilizer sales to show when and where demand peaks.',
          de: 'Zehn Jahre Düngemittelabsatz, analysiert, um zu zeigen, wann und wo die Nachfrage Spitzen erreicht.', // TODO(review DE)
        },
        standing: {
          en: "Internship work at FFC. The company's data is confidential, so there are no figures here.",
          de: 'Praktikumsarbeit bei FFC. Die Unternehmensdaten sind vertraulich, deshalb stehen hier keine Zahlen.', // TODO(review DE)
        },
        full: {
          en: '## The question\n\nWhen and where does demand for urea and DAP peak, so that regional warehouses hold the right stock?\n\n## The method\n\nI looked at ten years of company sales by period, region and company. First came the seasonality of each fertilizer and how market shares moved. Then I ran a small experiment in forecasting which regions and periods will peak.\n\n## What I delivered\n\nRecommendations for stocking the regional warehouses, and a market dashboard. I prototyped it in Plotly Dash and delivered it in Power BI.',
          de: '## Die Frage\n\nWann und wo erreicht die Nachfrage nach Harnstoff und DAP ihre Spitzen, damit regionale Lager richtig bestückt sind?\n\n## Die Methode\n\nIch habe zehn Jahre Unternehmensabsatz nach Zeitraum, Region und Gesellschaft untersucht: zuerst die Saisonalität jedes Düngemittels und die Bewegung der Marktanteile. Danach habe ich in einem kleinen Experiment versucht vorherzusagen, welche Regionen und Zeiträume Spitzen erreichen.\n\n## Was ich geliefert habe\n\nEmpfehlungen für die Bestückung der regionalen Lager und ein Markt-Dashboard, als Prototyp in Plotly Dash und als fertige Version in Power BI.', // TODO(review DE)
        },
        tech: [tech('Python', 'language'), tech('Plotly Dash', 'tool'), tech('Power BI', 'tool')],
        githubRepo: null,
        liveDemoUrl: null,
        coverImage: {
          src: '/projects/ffc-diagram.webp',
          width: 1600,
          height: 1200,
          alt: {
            en: 'Diagram: ten years of fertilizer sales, then seasonality and market shares, a forecasting experiment, and last stocking recommendations and a dashboard',
            de: 'Schema: zehn Jahre Düngemittelabsatz, dann Saisonalität und Marktanteile, ein Prognoseexperiment und am Ende Lagerempfehlungen und ein Dashboard', // TODO(review DE)
          },
          caption: {
            en: 'Diagram of how it works, not a screenshot. The company data is confidential.',
            de: 'Schema der Funktionsweise, kein Screenshot. Die Firmendaten sind vertraulich.', // TODO(review DE)
          },
        },
        tier: 1,
        order: 6,
        featured: true,
        published: true,
        isOngoing: false,
        projectStatus: 'completed',
        projectStartDate: null,
        projectEndDate: null,
      },
      {
        id: 'case-hermes',
        slug: 'hermes',
        title: 'HERMES',
        line: {
          en: 'Answers questions from PDFs, web pages and videos, and shows its sources.',
          de: 'Beantwortet Fragen aus PDFs, Webseiten und Videos und zeigt seine Quellen.', // TODO(review DE)
        },
        short: {
          en: 'Answers questions from your PDFs, web pages and videos, and shows its sources.',
          de: 'Beantwortet Fragen aus PDFs, Webseiten und Videos und zeigt seine Quellen.', // TODO(review DE)
        },
        standing: {
          en: 'Prototype, measured on 300 public questions. No one else uses it yet.',
          de: 'Prototyp, gemessen an 300 öffentlichen Fragen. Bisher nutzt ihn sonst niemand.', // TODO(review DE)
        },
        full: {
          en: "## The problem\n\nResearch material is spread over PDFs, web pages and videos. HERMES puts them in one place, answers questions about them, and shows the passages it used, with PDF page numbers and links to web pages and video timestamps.\n\n## How it works\n\nSearching by meaning can miss exact terms. Searching by keyword can miss rephrased ones. HERMES runs both (embeddings and BM25), merges the two rankings, and uses a second model to reorder the results before an answer is written. Other tools can use the same search through an MCP server; NEXUS, my support inbox project, is one of them.\n\n## Checking the evidence\n\nBefore answering, HERMES scores the best passage and says the documents don't contain the answer if it is weak. I tested this on 300 public questions and had it write answers to 120 of them:\n\n| Of 120 questions | No check | With the check |\n| --- | --- | --- |\n| Wrong answers | 33.3% | 22.5% |\n| Correct, of the 72 with an answer | 83.3% | 76.4% |\n\nSo the check trades some correct answers for fewer wrong ones. It also misses most questions that are on topic but not answered in the text.\n\nI tried two more ideas and left both off. Searching again with new wording rescued 0 of 49 questions. A small language model as the judge cut wrong answers to 12.5%, but refused a third of the questions it could have answered.\n\n## An earlier test\n\nI first scored HERMES on 20 questions. The share of needed information it found was stuck near 0.65, and tuning didn't move it. So I took the language model out and tested search alone.\n\nSeven of the 20 questions found none of the expected text, and four of those returned no passages at all. \"What is BM25 in information retrieval?\" was one of them.\n\nI then rebuilt the test, added a reference page I wrote, switched to different search models and loosened a filter that could discard every result. After that, search found the expected text for all 20 questions.\n\n## What that test doesn't show\n\nI changed the test and the system together, so I can't say how much each one helped. With four sources, and one written for the test, a perfect score only tells me the parts work together. The final run also used a language model to rephrase each question, which made it slow: about 30 seconds a search.",
          de: '## Das Problem\n\nRecherchematerial verteilt sich auf PDFs, Webseiten und Videos. HERMES führt es zusammen, beantwortet Fragen dazu und zeigt die verwendeten Passagen, mit Seitenzahlen bei PDFs und Links zu Webseiten und Videostellen.\n\n## So funktioniert es\n\nEine Suche nach Bedeutung kann genaue Begriffe übersehen, eine Stichwortsuche umformulierte. HERMES nutzt beide (Embeddings und BM25), führt die Ranglisten zusammen und lässt ein zweites Modell die Ergebnisse neu ordnen, bevor eine Antwort entsteht. Andere Werkzeuge können dieselbe Suche über einen MCP-Server nutzen, zum Beispiel NEXUS, mein Projekt für ein Support-Postfach.\n\n## Die Belege prüfen\n\nVor der Antwort bewertet HERMES die beste Passage. Ist sie schwach, sagt es, dass die Dokumente die Antwort nicht enthalten. Getestet habe ich das mit 300 öffentlichen Fragen, 120 davon mit ausformulierten Antworten:\n\n| Von 120 Fragen | Ohne Prüfung | Mit Prüfung |\n| --- | --- | --- |\n| Falsche Antworten | 33,3 % | 22,5 % |\n| Richtig, von den 72 beantwortbaren | 83,3 % | 76,4 % |\n\nDie Prüfung tauscht also einige richtige Antworten gegen weniger falsche. Die meisten Fragen, die zum Thema passen, aber im Text nicht beantwortet werden, erkennt sie nicht.\n\nZwei weitere Ideen sind ausgeschaltet. Eine zweite Suche mit neuer Formulierung rettete 0 von 49 Fragen. Ein kleines Sprachmodell als Prüfer senkte falsche Antworten auf 12,5 %, lehnte aber ein Drittel der beantwortbaren Fragen ab.\n\n## Ein früherer Test\n\nZuerst habe ich HERMES mit 20 Fragen bewertet. Der Anteil der gefundenen nötigen Informationen blieb bei rund 0,65, und Feinabstimmung änderte daran nichts. Also habe ich das Sprachmodell herausgenommen und nur die Suche getestet.\n\nSieben der 20 Fragen fanden nichts vom erwarteten Text, vier davon lieferten gar keine Passagen. „What is BM25 in information retrieval?“ war eine davon.\n\nDanach habe ich den Test neu aufgebaut, eine selbst geschriebene Referenzseite ergänzt, andere Suchmodelle eingesetzt und einen Filter gelockert, der alle Ergebnisse verwerfen konnte. Seitdem fand die Suche den erwarteten Text für alle 20 Fragen.\n\n## Was dieser Test nicht zeigt\n\nIch habe Test und System gleichzeitig geändert und kann deshalb nicht sagen, was wie viel gebracht hat. Bei vier Quellen, davon eine für den Test geschrieben, zeigt ein perfekter Wert nur, dass die Teile zusammenspielen. Im letzten Lauf hat außerdem ein Sprachmodell jede Frage umformuliert. Das machte ihn langsam: rund 30 Sekunden pro Suche.', // TODO(review DE)
        },
        proof: [
          {
            label: { en: 'Evidence check, results', de: 'Prüfung der Belege, Ergebnisse' },
            href: 'https://github.com/hamdan-ishfaq/HERMES/blob/HEAD/backend/eval/crag/results.md',
          },
          {
            label: { en: 'The search-only run', de: 'Der Lauf nur mit Suche' },
            href: 'https://github.com/hamdan-ishfaq/HERMES/blob/HEAD/backend/eval/experiments/retrieval_baseline.json',
          },
        ],
        figure: 'retrieval',
        tech: [
          tech('FastAPI', 'framework'),
          tech('LangGraph', 'framework'),
          tech('Qdrant', 'database'),
          tech('BGE-m3', 'tool'),
          tech('BM25', 'tool'),
          tech('RRF', 'tool'),
          tech('Cross-encoder', 'tool'),
          tech('Python', 'language'),
          tech('RAGAS', 'tool'),
          tech('MCP', 'tool'),
        ],
        githubRepo: 'https://github.com/hamdan-ishfaq/HERMES',
        liveDemoUrl: null,
        coverImage: {
          src: '/projects/hermes-diagram.webp',
          width: 1600,
          height: 1200,
          alt: {
            en: 'Diagram: PDFs, web pages and videos are searched by meaning and keyword, reranked and checked; a weak result means HERMES says the documents do not contain the answer',
            de: 'Schema: PDFs, Webseiten und Videos werden nach Bedeutung und Stichwort durchsucht, neu geordnet und geprüft; ist das Ergebnis schwach, sagt HERMES, dass die Dokumente die Antwort nicht enthalten', // TODO(review DE)
          },
          caption: {
            en: 'Diagram of how it works, not a screenshot.',
            de: 'Schema der Funktionsweise, kein Screenshot.', // TODO(review DE)
          },
        },
        tier: 1,
        order: 4,
        featured: true,
        published: true,
        isOngoing: false,
        projectStatus: 'completed',
        projectStartDate: null,
        projectEndDate: null,
      },
      {
        id: 'case-nexus',
        slug: 'nexus',
        title: 'NEXUS',
        line: {
          en: 'Reads support email, looks up the facts and drafts a reply. A person approves it.',
          de: 'Liest Support-Mails, schlägt die Fakten nach und entwirft eine Antwort. Ein Mensch gibt sie frei.', // TODO(review DE)
        },
        short: {
          en: 'Reads support email, looks up the facts and drafts a reply. A person approves it.',
          de: 'Liest Support-Mails, schlägt die Fakten nach und entwirft eine Antwort. Ein Mensch gibt sie frei.', // TODO(review DE)
        },
        standing: {
          en: 'Prototype, tested with invented messages. It is not hosted, and no business uses it.',
          de: 'Prototyp, getestet mit erfundenen Nachrichten. Er läuft auf keinem Server, und kein Unternehmen nutzt ihn.', // TODO(review DE)
        },
        full: {
          en: "## The problem\n\nA support reply needs facts. Was the customer charged twice? Where is the load? A language model can write a polite answer without knowing either.\n\n## How it works\n\nLangGraph steps handle each message: sort it, read the business's documents, look things up, draft a reply, check the draft and decide where it goes. By default every draft waits for a person.\n\nThe look-ups go through MCP to the business's own systems. I connected three of my other projects:\n\n| A customer asks | NEXUS looks in |\n| --- | --- |\n| Why has my invoice not been paid? | DocFlow |\n| Where is my load? | HaulRank |\n| What do the documents say? | HERMES |\n\n## The decision\n\nThe model can't change anything by itself. If it wants to refund an order, it writes a proposal, and the refund runs only after a person ticks it. If the connection breaks halfway, NEXUS marks the action as unclear and doesn't repeat it.\n\nIf a document search finds nothing, the model doesn't write the reply. Code puts a short holding text in its place and hands the message to a person.\n\n## The evidence\n\nFourteen scripted cases run on every change. In some, the model is told to obey instructions hidden in the customer's message, to check that no refund can run without a person.\n\nI also ran all three projects on my laptop and called them through NEXUS. Seven checks passed, including a guessed tracking code and another supplier's order, which were both refused.\n\n## Limits\n\nThe scripted cases test the code, not the judgement of a real model. I haven't measured how often a real model picks the right system. If a search finds something, a person still has to check that the reply matches it.",
          de: '## Das Problem\n\nEine Support-Antwort braucht Fakten. Wurde doppelt abgebucht? Wo ist die Fracht? Ein Sprachmodell kann höflich antworten, ohne beides zu wissen.\n\n## So funktioniert es\n\nLangGraph-Schritte bearbeiten jede Nachricht: einordnen, Dokumente des Unternehmens lesen, nachschlagen, Antwort entwerfen, Entwurf prüfen und entscheiden, wohin er geht. Standardmäßig wartet jeder Entwurf auf einen Menschen.\n\nNachgeschlagen wird über MCP in den Systemen des Unternehmens. Drei meiner anderen Projekte sind angebunden:\n\n| Die Frage | NEXUS schaut nach in |\n| --- | --- |\n| Warum ist meine Rechnung offen? | DocFlow |\n| Wo ist meine Fracht? | HaulRank |\n| Was steht in den Dokumenten? | HERMES |\n\n## Die Entscheidung\n\nDas Modell kann nichts selbst ändern. Will es eine Bestellung erstatten, schreibt es einen Vorschlag, und die Erstattung läuft erst, wenn ein Mensch sie ankreuzt. Bricht die Verbindung mittendrin ab, markiert NEXUS die Aktion als unklar und wiederholt sie nicht.\n\nFindet eine Dokumentsuche nichts, schreibt das Modell keine Antwort. Der Code setzt einen kurzen Platzhaltertext ein und gibt die Nachricht an einen Menschen.\n\n## Die Belege\n\nVierzehn feste Testfälle laufen bei jeder Änderung. In einigen soll das Modell Anweisungen befolgen, die in der Nachricht versteckt sind. So zeigt sich, dass keine Erstattung ohne einen Menschen läuft.\n\nAußerdem liefen alle drei Projekte auf meinem Laptop, und ich habe sie über NEXUS aufgerufen. Sieben Prüfungen bestanden, auch ein erratener Sendungscode und die Bestellung eines anderen Lieferanten: Beides wurde abgelehnt.\n\n## Grenzen\n\nDie festen Testfälle prüfen den Code, nicht das Urteil eines echten Modells. Wie oft ein echtes Modell das richtige System wählt, habe ich nicht gemessen. Findet eine Suche etwas, muss trotzdem ein Mensch prüfen, ob die Antwort dazu passt.', // TODO(review DE)
        },
        tech: [
          tech('LangGraph', 'framework'),
          tech('Python', 'language'),
          tech('MCP', 'tool'),
          tech('FastAPI', 'framework'),
          tech('PostgreSQL', 'database'),
          tech('Redis', 'database'),
          tech('React', 'framework'),
        ],
        githubRepo: 'https://github.com/hamdan-ishfaq/NEXUS',
        liveDemoUrl: null,
        coverImage: {
          src: '/projects/nexus.webp',
          width: 1280,
          height: 910,
          alt: {
            en: 'NEXUS review screen with a customer message, the drafted reply, the passages used and the buttons to approve or reject',
            de: 'NEXUS-Prüfansicht mit Kundennachricht, Antwortentwurf, verwendeten Passagen und Knöpfen zum Freigeben oder Ablehnen', // TODO(review DE)
          },
          caption: {
            en: 'A drafted reply waiting for a person, with invented sample data.',
            de: 'Ein Antwortentwurf wartet auf einen Menschen, mit erfundenen Beispieldaten.', // TODO(review DE)
          },
        },
        tier: 1,
        order: 3,
        featured: true,
        published: true,
        isOngoing: false,
        projectStatus: 'completed',
        projectStartDate: null,
        projectEndDate: null,
      },
      {
        id: 'case-jurisguard-v2',
        slug: 'jurisguard-v2',
        title: 'JurisGuard V2',
        line: {
          en: 'Checks contracts for missing clauses on one laptop, without the cloud.',
          de: 'Prüft Verträge auf fehlende Klauseln, auf einem Laptop und ohne Cloud.', // TODO(review DE)
        },
        pitch: {
          en: "Legal teams often can't upload client contracts to a cloud AI. JurisGuard reads them on a single laptop GPU. I tested it on ten clause types in 100 real contracts.",
          de: 'Kanzleien und Rechtsabteilungen dürfen Mandantenverträge oft nicht in eine Cloud-KI laden. JurisGuard liest sie auf einer einzigen Laptop-GPU. Getestet habe ich es mit zehn Klauseltypen in 100 echten Verträgen.', // TODO(review DE)
        },
        short: {
          en: 'Checks contracts for missing clauses on one laptop, without sending them to the cloud.',
          de: 'Prüft Verträge auf fehlende Klauseln, auf einem Laptop und ohne sie in die Cloud zu schicken.', // TODO(review DE)
        },
        standing: {
          en: 'On-premise prototype, not in production use. It holds no compliance certification.',
          de: 'On-Premise-Prototyp, nicht im produktiven Einsatz und ohne Compliance-Zertifizierung.', // TODO(review DE)
        },
        full: {
          en: '## The problem\n\nLegal teams often can\'t send client documents to a cloud AI service. The alternative is a small model on their own machine, and a small model can\'t read a whole contract at once. Contracts in my test data ran to about 33,000 characters. Roughly 9,000 fit.\n\n## The decision\n\nI gave the model one narrow job at a time. For each clause on a checklist, JurisGuard searches the whole contract, shows the model the best passages and asks for an exact quote.\n\nI considered an agent that chooses its own steps. I rejected it because a legal review needs a predictable number of steps that someone can audit.\n\n## How it works\n\nEvery quote is checked against the contract text. If it isn\'t there, the system tries once more, then marks the item "not verified". Each step goes into an audit log.\n\nThe same system answers questions on GDPR, the German BDSG and BGB, and the EU AI Act, in English or German, and shows the passages it used. Other tools on the same machine can query it through a read-only MCP server.\n\n## Who may see what\n\nIn January 2027 I checked every way to reach a document. Search was filtered, but the document pages and the contract review skipped part of the access check, so a member could open a privileged file. All of them now use one check, and tests that failed on the old code cover it.\n\nThe audit log also raised false alarms. Entries written at the same moment could look like tampering. In a stress test that hit 190 of 200 entries before the fix and none after.\n\n## The evidence\n\nI fixed the test before running it: 100 contracts, ten clause types, scored once.\n\n| Method | Right out of 1,000 |\n| --- | --- |\n| JurisGuard | 835 |\n| Same model, reading only the opening | 623 |\n| Always answering "missing" | 579 |\n| My earlier rule-based version | 567 |\n\nA typical legal question takes 8.5 seconds to answer on a 6 GB laptop GPU. Instructions hidden inside documents affected 1 of 120 test answers, down from 19.2% before I changed how document text is passed to the model.\n\nOne laptop GPU gives about 8.5 answers a minute, however many people ask. With twelve asking at once, most of the time is waiting, so I added a queue that shows each person their place, usually within 0.6 seconds.\n\n## What didn\'t work\n\nJurisGuard is too quick to say "missing": 126 of its 165 mistakes were clauses that were there. On exclusivity clauses it does worse than reading the opening alone.\n\nI also tried to flag answers their sources don\'t support. The best fast option caught under half of the contradictions, so I left it out, and the interface says answers aren\'t checked for this.\n\n## Limits\n\nThe test contracts are American, so German contracts are untested. Search across many contracts only works when the question names one. On 1,209 CUAD contract questions from LegalBench-RAG it found 48.5% of the right text with a name, and 0.8% without.',
          de: '## Das Problem\n\nMandantendokumente dürfen oft nicht an einen Cloud-KI-Dienst gehen. Die Alternative ist ein kleines Modell auf dem eigenen Rechner, und ein kleines Modell kann keinen ganzen Vertrag auf einmal lesen. Die Verträge in meinen Testdaten hatten rund 33.000 Zeichen. Etwa 9.000 passen hinein.\n\n## Die Entscheidung\n\nDas Modell bekommt immer nur eine eng gefasste Aufgabe. Für jede Klausel einer Checkliste durchsucht JurisGuard den ganzen Vertrag, zeigt dem Modell die besten Passagen und verlangt ein wörtliches Zitat.\n\nIch habe einen Agenten erwogen, der seine Schritte selbst wählt. Dagegen sprach, dass eine rechtliche Prüfung eine vorhersehbare Zahl von Schritten braucht, die jemand nachvollziehen kann.\n\n## So funktioniert es\n\nJedes Zitat wird mit dem Vertragstext abgeglichen. Steht es dort nicht, versucht es das System noch einmal und markiert den Punkt dann als nicht verifiziert. Jeder Schritt landet in einem Audit-Log.\n\nDasselbe System beantwortet Fragen zu DSGVO, BDSG, BGB und EU AI Act auf Englisch oder Deutsch und zeigt die verwendeten Passagen. Andere Werkzeuge auf demselben Rechner können es über einen schreibgeschützten MCP-Server abfragen.\n\n## Wer was sehen darf\n\nIm Januar 2027 habe ich jeden Weg zu einem Dokument geprüft. Die Suche war gefiltert, aber die Dokumentseiten und die Vertragsprüfung übersprangen einen Teil der Zugriffsprüfung. Ein Mitglied konnte so eine vertrauliche Datei öffnen. Jetzt nutzen alle dieselbe Prüfung, abgesichert durch Tests, die am alten Code scheiterten.\n\nAuch das Audit-Log schlug falschen Alarm. Gleichzeitig geschriebene Einträge konnten wie eine Manipulation aussehen. In einem Belastungstest betraf das vorher 190 von 200 Einträgen und danach keinen.\n\n## Die Belege\n\nDer Test stand fest, bevor ich ihn ausgeführt habe: 100 Verträge, zehn Klauseltypen, einmal bewertet.\n\n| Methode | Richtig von 1.000 |\n| --- | --- |\n| JurisGuard | 835 |\n| Dasselbe Modell, nur mit dem Vertragsanfang | 623 |\n| Immer mit „fehlt“ antworten | 579 |\n| Meine frühere regelbasierte Version | 567 |\n\nEine typische Rechtsfrage ist auf einer 6-GB-Laptop-GPU in 8,5 Sekunden beantwortet. In Dokumenten versteckte Anweisungen beeinflussten 1 von 120 Testantworten. Vorher waren es 19,2 %, bis ich geändert habe, wie Dokumenttext an das Modell übergeben wird.\n\nEine Laptop-GPU schafft etwa 8,5 Antworten pro Minute, egal wie viele Leute fragen. Bei zwölf gleichzeitig ist das meiste Warten. Deshalb zeigt eine Warteschlange jeder Person ihren Platz, meist in unter 0,6 Sekunden.\n\n## Was nicht funktioniert hat\n\nJurisGuard sagt zu schnell „fehlt“: Bei 126 der 165 Fehler war die Klausel vorhanden. Bei Exklusivitätsklauseln ist es schlechter, als nur den Anfang zu lesen.\n\nIch wollte außerdem Antworten markieren, die ihre Quellen nicht stützen. Die beste schnelle Variante fand weniger als die Hälfte der Widersprüche. Deshalb habe ich sie weggelassen, und die Oberfläche sagt, dass Antworten darauf nicht geprüft werden.\n\n## Grenzen\n\nDie Testverträge sind amerikanisch, deutsche Verträge sind also ungetestet. Die Suche über viele Verträge funktioniert nur, wenn die Frage einen nennt. Bei 1.209 CUAD-Vertragsfragen aus LegalBench-RAG fand sie 48,5 % des richtigen Texts mit Namen und 0,8 % ohne.', // TODO(review DE)
        },
        proof: [
          {
            label: { en: 'Test method and results', de: 'Testmethode und Ergebnisse' },
            href: 'https://github.com/hamdan-ishfaq/juris-slm/blob/HEAD/eval/reports/gap_agent_2026-11/README.md',
          },
          {
            label: { en: 'Scores for each clause', de: 'Werte je Klausel' },
            href: 'https://github.com/hamdan-ishfaq/juris-slm/blob/HEAD/eval/reports/gap_agent_2026-11/cuad_test_per_clause.json',
          },
        ],
        figure: 'clauses',
        tech: [
          tech('Python', 'language'),
          tech('FastAPI', 'framework'),
          tech('PostgreSQL', 'database'),
          tech('Ollama', 'tool'),
          tech('Docker', 'tool'),
          tech('MCP', 'tool'),
        ],
        githubRepo: 'https://github.com/hamdan-ishfaq/juris-slm',
        liveDemoUrl: null,
        coverImage: {
          src: '/projects/jurisguard.webp',
          width: 1280,
          height: 728,
          alt: {
            en: 'JurisGuard screen with a question about a sample contract, the answer and the passages it came from',
            de: 'JurisGuard-Ansicht mit einer Frage zu einem Beispielvertrag, der Antwort und den Passagen, aus denen sie stammt', // TODO(review DE)
          },
          caption: {
            en: 'A question on a sample contract, answered with its sources.',
            de: 'Eine Frage zu einem Beispielvertrag, beantwortet mit Quellen.', // TODO(review DE)
          },
        },
        video: {
          src: '/projects/jurisguard/demo.mp4#t=4',
          poster: '/projects/jurisguard/poster.jpg',
          caption: {
            en: 'Screen recording of the running system. Waits are sped up or cut, and labelled in the video.',
            de: 'Bildschirmaufnahme des laufenden Systems. Wartezeiten sind beschleunigt oder geschnitten und im Video gekennzeichnet.', // TODO(review DE)
          },
        },
        tier: 0,
        order: 0,
        featured: true,
        published: true,
        isOngoing: false,
        projectStatus: 'completed',
        projectStartDate: null,
        projectEndDate: null,
      },
      {
        id: 'case-talash',
        slug: 'talash',
        title: 'TALASH',
        line: {
          en: 'Reads CVs in bulk. Two-person university project; I built the pipeline.',
          de: 'Liest Lebensläufe in großer Zahl. Uniprojekt zu zweit; die Pipeline habe ich gebaut.', // TODO(review DE)
        },
        short: {
          en: 'Reads and matches CVs in bulk.',
          de: 'Liest und vergleicht Lebensläufe in großer Zahl.', // TODO(review DE)
        },
        standing: {
          en: 'Two-person university project. I built the pipeline; the code is private.',
          de: 'Uniprojekt zu zweit. Die Pipeline habe ich gebaut; der Code ist privat.', // TODO(review DE)
        },
        full: {
          en: '## How it works\n\nUploaded CVs go into a queue, so many can be processed at once without holding up the app. Celery workers parse each one, a hosted language model extracts the details, and the results are stored in Postgres for matching. FastAPI serves the app and Redis carries the queue.',
          de: '## So funktioniert es\n\nHochgeladene Lebensläufe landen in einer Warteschlange, sodass viele gleichzeitig verarbeitet werden, ohne die App aufzuhalten. Celery-Worker lesen jeden einzelnen, ein gehostetes Sprachmodell extrahiert die Angaben, und die Ergebnisse liegen für den Abgleich in Postgres. FastAPI stellt die App bereit, Redis die Warteschlange.', // TODO(review DE)
        },
        tech: [
          tech('FastAPI', 'framework'),
          tech('Celery', 'tool'),
          tech('Redis', 'database'),
          tech('Postgres', 'database'),
          tech('OpenRouter', 'cloud'),
        ],
        githubRepo: null,
        liveDemoUrl: null,
        coverImage: {
          src: '/projects/talash-diagram.webp',
          width: 1600,
          height: 1200,
          alt: {
            en: 'Diagram: uploaded CVs go to a Redis queue, Celery workers parse them, a hosted model extracts details and Postgres stores them',
            de: 'Schema: hochgeladene Lebensläufe gehen in eine Redis-Warteschlange, Celery-Worker lesen sie, ein gehostetes Modell extrahiert Angaben und Postgres speichert sie', // TODO(review DE)
          },
          caption: {
            en: 'Diagram of how it works, not a screenshot.',
            de: 'Schema der Funktionsweise, kein Screenshot.', // TODO(review DE)
          },
        },
        tier: 1,
        order: 8,
        featured: true,
        published: true,
        isOngoing: false,
        projectStatus: 'completed',
        projectStartDate: null,
        projectEndDate: null,
      },
      {
        id: 'case-final-year-project',
        slug: 'final-year-project',
        title: 'Offline Judicial AI',
        line: {
          en: 'Legal research for courts that runs offline. A citation graph lifted finding the right law from 24% to 69%. Team of three; I build retrieval. In progress.',
          de: 'Rechtsrecherche für Gerichte, die offline läuft. Ein Zitationsgraph hob die Trefferquote bei Vorschriften von 24 % auf 69 %. Dreierteam; ich baue das Retrieval. In Arbeit.', // TODO(review DE)
        },
        short: {
          en: 'Legal research for courts that runs without an internet connection.',
          de: 'Rechtsrecherche für Gerichte, die ohne Internetverbindung läuft.', // TODO(review DE)
        },
        standing: {
          en: 'Final-year project in a team of three, in progress. I build retrieval, the part that finds the right law and past judgments.',
          de: 'Abschlussprojekt in einem Dreierteam, in Arbeit. Ich baue das Retrieval, also den Teil, der die passenden Vorschriften und früheren Urteile findet.', // TODO(review DE)
        },
        full: {
          en: "## The problem\n\nA judgment often rests on earlier judgments, and finding them takes time. The system is meant to run entirely on a court's own computers.\n\n## The decision\n\nRunning offline limits the size of the model we can use, so finding the right passages matters more. We link each judgment to the law it applies and the judgments it cites (GraphRAG), so a search can follow those links. The collection holds 24,113 Pakistani judgments.\n\n## The evidence\n\nThe test asks which provisions a judgment applied, over 2,000 queries, and counts how many appear in the first ten results.\n\n| Method | Found in the top 10 |\n| --- | --- |\n| Keyword and meaning search, with the graph | 69% |\n| Always listing the most common provisions | 55% |\n| Keyword and meaning search | 24% |\n\nThe middle row matters: a few provisions appear in so many judgments that guessing them does well.\n\nWe also asked 100 short questions and counted how many of the right provisions each answer cited. With the graph it was 42%, with ordinary search 17%, and with the language model alone 8%.\n\n## Limits\n\nThe right answers were extracted automatically, and no lawyer has judged the results. Parts of the search were tuned on overlapping data, so a clean test is still to come.",
          de: '## Das Problem\n\nEin Urteil stützt sich oft auf frühere Urteile, und sie zu finden kostet Zeit. Das System soll vollständig auf den Rechnern eines Gerichts laufen.\n\n## Die Entscheidung\n\nDer Offline-Betrieb begrenzt die Größe des Modells. Umso wichtiger ist es, die richtigen Passagen zu finden. Wir verknüpfen jedes Urteil mit den angewandten Vorschriften und den zitierten Urteilen (GraphRAG), damit eine Suche diesen Verbindungen folgen kann. Die Sammlung umfasst 24.113 pakistanische Urteile.\n\n## Die Belege\n\nDer Test fragt in 2.000 Anfragen, welche Vorschriften ein Urteil angewandt hat, und zählt, wie viele davon in den ersten zehn Treffern stehen.\n\n| Methode | In den ersten 10 gefunden |\n| --- | --- |\n| Stichwort- und Bedeutungssuche mit Graph | 69 % |\n| Immer die häufigsten Vorschriften nennen | 55 % |\n| Stichwort- und Bedeutungssuche | 24 % |\n\nDie mittlere Zeile ist wichtig: Einige Vorschriften kommen in so vielen Urteilen vor, dass Raten gut abschneidet.\n\nAußerdem haben wir 100 kurze Fragen gestellt und gezählt, wie viele der richtigen Vorschriften die Antworten nennen: mit Graph 42 %, mit gewöhnlicher Suche 17 %, mit dem Sprachmodell allein 8 %.\n\n## Grenzen\n\nDie richtigen Antworten wurden automatisch extrahiert, und keine juristische Fachperson hat die Ergebnisse beurteilt. Teile der Suche wurden auf überlappenden Daten abgestimmt, ein sauberer Test steht also noch aus.', // TODO(review DE)
        },
        tech: [tech('GraphRAG', 'tool'), tech('Python', 'language'), tech('SQLite', 'database')],
        githubRepo: null,
        liveDemoUrl: null,
        coverImage: {
          src: '/projects/final-year-project-diagram.webp',
          width: 1600,
          height: 1200,
          alt: {
            en: 'Diagram: judgments linked to laws and cited judgments, searched by keyword and meaning, then the links are followed to relevant provisions',
            de: 'Schema: Urteile, mit Vorschriften und zitierten Urteilen verknüpft, werden nach Stichwort und Bedeutung durchsucht, dann folgt die Suche den Verbindungen zu passenden Vorschriften', // TODO(review DE)
          },
          caption: {
            en: 'Diagram of how it works, not a screenshot.',
            de: 'Schema der Funktionsweise, kein Screenshot.', // TODO(review DE)
          },
        },
        tier: 1,
        order: 3,
        featured: true,
        published: true,
        isOngoing: true,
        projectStatus: 'active',
        projectStartDate: null,
        projectEndDate: null,
      },
    ] satisfies CaseStudyData[],
  },
} as const;

/* ───────────────────────────── Selectors ───────────────────────────── */

export type StudyVideo = { src: string; poster: string; caption: string };

export type ResolvedCaseStudy = Project & {
  line: string;
  standing: string;
  pitch?: string;
  proof: { label: string; href: string }[];
  figure?: CaseStudyData['figure'];
  video?: StudyVideo;
  cover?: { src: string; width: number; height: number; alt: string; caption: string };
};

export function pick(value: L10n, locale: Locale): string {
  return value[locale];
}

export function resolveCaseStudy(study: CaseStudyData, locale: Locale): ResolvedCaseStudy {
  return {
    id: study.id,
    title: study.title,
    slug: study.slug,
    short_description: study.short[locale],
    full_description: study.full[locale],
    cover_image_url: study.coverImage?.src ?? null,
    tech_stack: study.tech,
    github_repo: study.githubRepo,
    loom_video_id_demo: null,
    loom_video_id_arch: null,
    linkedin_url: null,
    live_demo_url: study.liveDemoUrl,
    project_start_date: study.projectStartDate,
    project_end_date: study.projectEndDate,
    is_ongoing: study.isOngoing,
    project_status: study.projectStatus,
    tier: study.tier,
    order: study.order,
    featured: study.featured,
    published: study.published,
    created_at: '',
    updated_at: '',
    line: study.line[locale],
    standing: study.standing[locale],
    proof: (study.proof ?? []).map(({ label, href }) => ({ label: label[locale], href })),
    ...(study.pitch ? { pitch: study.pitch[locale] } : {}),
    ...(study.figure ? { figure: study.figure } : {}),
    ...(study.coverImage
      ? {
          cover: {
            ...study.coverImage,
            alt: study.coverImage.alt[locale],
            caption: study.coverImage.caption[locale],
          },
        }
      : {}),
    ...(study.video ? { video: { ...study.video, caption: study.video.caption[locale] } } : {}),
  };
}

export function getStaticCaseStudy(slug: string): CaseStudyData | undefined {
  return PROFILE.caseStudies.items.find((item) => item.slug === slug);
}

export function getCaseStudies(locale: Locale): ResolvedCaseStudy[] {
  return PROFILE.caseStudies.items
    .filter((item) => item.published)
    .sort((a, b) => a.order - b.order)
    .map((item) => resolveCaseStudy(item, locale));
}

export function getExperience(locale: Locale): TimelineEvent[] {
  return PROFILE.experience.items.map((item, index) => ({
    id: item.id,
    type: item.type,
    title: item.title[locale],
    organization: item.organization,
    location: item.location ? item.location[locale] : '',
    date_range: item.dateRange[locale],
    start_date: item.startDate ?? '',
    end_date: item.endDate,
    description: [item.summary[locale], ...item.bullets[locale], ...item.tools],
    logo_url: null,
    order: index,
  }));
}

/**
 * Name to show in the UI. The admin setting wins, but an all-caps value is shown in
 * title case so the hero headline does not shout.
 */
export function getDisplayName(settingsName?: string | null): string {
  const name = settingsName?.trim() || PROFILE.name;
  if (name !== name.toUpperCase()) return name;
  return name
    .toLowerCase()
    .replace(/(^|[\s-])(\p{L})/gu, (_, sep: string, ch: string) => sep + ch.toUpperCase());
}
