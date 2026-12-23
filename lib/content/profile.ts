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

export type CaseStudyData = {
  id: string;
  slug: string;
  title: string;
  /** One plain sentence for the home page list. */
  line: L10n;
  /** The home page paragraph of the two projects shown in full. */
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
  figure?: 'clauses' | 'loads' | 'retrieval';
  tech: TechStackItem[];
  githubRepo: string | null;
  liveDemoUrl: string | null;
  /** Path under /public, e.g. a real screenshot of the running project. */
  coverImage: string | null;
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

export const PROFILE = {
  name: 'Muhammad Hamdan Ishfaq',
  hero: {
    statement: {
      en: "I build data pipelines and local AI systems. I'm finishing a data science degree and looking for remote data or AI engineering roles.",
      de: 'Ich baue Datenpipelines und lokale KI-Systeme. Ich schließe gerade mein Data-Science-Studium ab und suche Remote-Stellen im Data oder AI Engineering.', // TODO(review DE)
    },
  },
  about: {
    title: { en: 'About', de: 'Über mich' },
    /** The about page, after the statement. */
    paragraphs: {
      en: [
        "I'm currently a part-time Data Engineer Intern at Victreat Health Tech, working on ETL pipelines, data cleaning and pipeline reliability. Before that I was on the founding engineering team at ASCEND Tower (agent workflows, reinforcement learning, digital twins), built a gateway at NUST that places machine learning jobs by free GPU memory, and worked on an edge-AI vehicle-inspection system on NVIDIA Jetson at NexPred.",
        "At Fauji Fertilizer Company I analysed ten years of urea and DAP sales to support demand planning. I'm available remotely, with flexible hours for US time zones.",
      ],
      de: [
        'Derzeit bin ich Data Engineer Intern in Teilzeit bei Victreat Health Tech und arbeite an ETL-Pipelines, Datenbereinigung und Pipeline-Zuverlässigkeit. Davor war ich im Gründungs-Engineering-Team bei ASCEND Tower (Agenten-Workflows, Reinforcement Learning, digitale Zwillinge), habe an der NUST ein Gateway gebaut, das Machine-Learning-Jobs nach freiem GPU-Speicher verteilt, und bei NexPred an einem Edge-AI-System zur Fahrzeuginspektion auf NVIDIA Jetson gearbeitet.', // TODO(review DE)
        'Bei Fauji Fertilizer Company habe ich zehn Jahre Harnstoff- und DAP-Absatzdaten analysiert, um die Bedarfsplanung zu unterstützen. Ich bin remote verfügbar, mit flexiblen Zeiten für US-Zeitzonen.', // TODO(review DE)
      ],
    },
    /** The home page paragraph, and the opening of the about page. */
    statement: {
      en: 'I study data science at NUST in Islamabad and graduate in June 2027. My own projects include a legal research assistant that runs on one laptop GPU, and I publish its failed runs too.',
      de: 'Ich studiere Data Science an der NUST in Islamabad und schließe im Juni 2027 ab. Zu meinen eigenen Projekten gehört ein Rechtsrecherche-Assistent, der auf einer Laptop-GPU läuft. Auch seine gescheiterten Läufe veröffentliche ich.', // TODO(review DE)
    },
    /** Tools by area, each beside the work that used them. */
    core: [
      {
        label: { en: 'Data', de: 'Daten' },
        tools: 'Python, SQL, PostgreSQL, Redis, Celery, Apache Airflow',
        used: [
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
          en: 'Data Engineer Intern, Victreat Health Tech',
          de: 'Data Engineer Intern, Victreat Health Tech',
        },
      },
      {
        label: { en: 'Degree', de: 'Studium' },
        value: { en: 'BS Data Science, NUST, June 2027', de: 'BS Data Science, NUST, Juni 2027' },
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
      en: 'Five internships since April 2026, alongside my degree.',
      de: 'Fünf Praktika seit April 2026, neben dem Studium.', // TODO(review DE)
    },
    items: [
      {
        id: 'victreat',
        title: { en: 'Data Engineer Intern (part-time)', de: 'Data Engineer Intern (Teilzeit)' }, // TODO(review DE)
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
        title: { en: 'AI Engineer Intern', de: 'AI Engineer Intern' },
        organization: 'ASCEND Tower',
        location: { en: 'Islamabad, Pakistan', de: 'Islamabad, Pakistan' },
        dateRange: { en: 'Sep to Dec 2026', de: 'Sep. bis Dez. 2026' },
        startDate: '2026-09-01',
        endDate: '2026-12-31',
        isPresent: false,
        type: 'corporate',
        summary: {
          en: 'Built agent workflows as part of the founding engineering team on a proprietary AI engineering platform.',
          de: 'Agenten-Workflows gebaut, im Gründungsteam der Entwicklung einer proprietären KI-Engineering-Plattform.', // TODO(review DE)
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
            'Owned the architecture, backend and deployment.',
          ],
          de: [
            'Router und asynchrones FastAPI-Gateway entworfen, die Jobs nach dem gerade freien GPU-Speicher verteilen, ohne feste Zuordnung.',
            'Architektur, Backend und Deployment verantwortet.',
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
            'Built the market dashboard, and a small model that forecasts which regions and periods will peak.',
            'Diagnosed delivery blocks and checked master data in a live SAP S/4HANA system, and wrote a 14-document knowledge base for onboarding.',
          ],
          de: [
            'Das Markt-Dashboard gebaut, dazu ein kleines Modell, das vorhersagt, welche Regionen und Zeiträume Spitzen erreichen.',
            'In einem produktiven SAP-S/4HANA-System Liefersperren untersucht und Stammdaten geprüft sowie eine Wissensbasis aus 14 Dokumenten für die Einarbeitung geschrieben.',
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
          en: "## The problem\n\nThe best-paid load can be a poor choice. The truck may have to drive hundreds of miles empty to collect it, or the driver may run out of legal hours. A dispatcher at a small carrier has to weigh all of this quickly.\n\n## The decision\n\nI kept the language model out of the ranking. A dispatcher needs to see why one load beats another, and asking twice should give the same answer. The cost is flexibility: the system only considers the factors I wrote into it.\n\n## How it works\n\nHaulRank first removes loads the truck can't carry or the driver can't finish within legal hours. It scores the rest on pay, empty miles and preferred destinations, and looks for a return load. With several trucks it uses OR-Tools to match trucks to loads.\n\nThe model turns a typed request into tool calls and describes the results. If it names a load that isn't in the results, the app replaces its text with a plain template.\n\n## The evidence\n\nIn the demo data, the Dallas truck's top-ranked single load earns about $114 an hour after fuel. Taking a load to Houston and another back earns about $188. I planted that pair in the demo data to test the search.\n\nA scripted run against the live site passed 183 checks on 14 July 2026.\n\n## What didn't work\n\nAn audit of the first version, on 12 July 2026, concluded it wasn't ready to publish. Any user could edit any load, and two trucks could be accepted for the same job. I restricted editing and added a database rule that allows one active truck per load. The audit and the fixes are in the repo.\n\n## Limits\n\nThe loads are synthetic. The app checks load numbers in the model's text, but not dollar amounts.",
          de: '## Das Problem\n\nDie bestbezahlte Fracht kann eine schlechte Wahl sein. Vielleicht fährt der Lkw Hunderte Meilen leer dorthin, oder dem Fahrer geht die erlaubte Lenkzeit aus. In der Disposition einer kleinen Spedition muss das alles schnell abgewogen werden.\n\n## Die Entscheidung\n\nDas Sprachmodell bleibt aus der Bewertung heraus. In der Disposition muss sichtbar sein, warum eine Fracht besser ist, und zweimal gefragt sollte dieselbe Antwort kommen. Der Preis ist Flexibilität: Das System berücksichtigt nur Faktoren, die ich eingebaut habe.\n\n## So funktioniert es\n\nHaulRank entfernt zuerst Frachten, die der Lkw nicht laden kann oder die nicht in die Lenkzeit passen. Den Rest bewertet es nach Bezahlung, Leerkilometern und bevorzugten Zielen und sucht eine Rückfracht. Bei mehreren Lkw ordnet es Fahrzeuge und Frachten mit OR-Tools zu.\n\nDas Modell übersetzt eine getippte Anfrage in Tool-Aufrufe und beschreibt die Ergebnisse. Nennt es eine Fracht, die nicht in den Ergebnissen steht, ersetzt die App den Text durch eine einfache Vorlage.\n\n## Die Belege\n\nIn den Demodaten bringt die bestplatzierte Einzelfracht des Lkw in Dallas nach Kraftstoff rund 114 $ pro Stunde. Eine Fracht nach Houston und eine zurück bringen rund 188 $. Dieses Paar habe ich in die Demodaten eingebaut, um die Suche zu testen.\n\nEin Skriptlauf gegen die Live-Seite bestand am 14. Juli 2026 183 Prüfungen.\n\n## Was nicht funktioniert hat\n\nEin Audit der ersten Version vom 12. Juli 2026 kam zu dem Schluss, dass sie nicht veröffentlicht werden sollte. Alle Nutzer konnten jede Fracht bearbeiten, und zwei Lkw konnten für denselben Auftrag angenommen werden. Ich habe die Bearbeitung eingeschränkt und eine Datenbankregel ergänzt, die nur einen aktiven Lkw pro Fracht erlaubt. Audit und Korrekturen liegen im Repository.\n\n## Grenzen\n\nDie Frachten sind synthetisch. Die App prüft Frachtnummern im Text des Modells, aber keine Dollarbeträge.', // TODO(review DE)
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
        coverImage: null,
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
          en: '## The question\n\nWhen and where does demand for urea and DAP peak, so that regional warehouses hold the right stock?\n\n## The method\n\nI looked at ten years of company sales by period, region and company. First came the seasonality of each fertilizer and how market shares moved. Then I built a small model that forecasts which regions and periods will peak.\n\n## What I delivered\n\nRecommendations for stocking the regional warehouses, and a market dashboard. I prototyped it in Plotly Dash and delivered it in Power BI.',
          de: '## Die Frage\n\nWann und wo erreicht die Nachfrage nach Harnstoff und DAP ihre Spitzen, damit regionale Lager richtig bestückt sind?\n\n## Die Methode\n\nIch habe zehn Jahre Unternehmensabsatz nach Zeitraum, Region und Gesellschaft untersucht: zuerst die Saisonalität jedes Düngemittels und die Bewegung der Marktanteile. Danach habe ich ein kleines Modell gebaut, das vorhersagt, welche Regionen und Zeiträume Spitzen erreichen.\n\n## Was ich geliefert habe\n\nEmpfehlungen für die Bestückung der regionalen Lager und ein Markt-Dashboard, als Prototyp in Plotly Dash und als fertige Version in Power BI.', // TODO(review DE)
        },
        tech: [tech('Python', 'language'), tech('Plotly Dash', 'tool'), tech('Power BI', 'tool')],
        githubRepo: null,
        liveDemoUrl: null,
        coverImage: null,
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
        id: 'case-hermes',
        slug: 'hermes',
        title: 'HERMES',
        line: {
          en: 'Answers questions from PDFs, web pages and videos, and links each source.',
          de: 'Beantwortet Fragen aus PDFs, Webseiten und Videos und verlinkt jede Quelle.', // TODO(review DE)
        },
        short: {
          en: 'Answers questions from your PDFs, web pages and videos, and links each source.',
          de: 'Beantwortet Fragen aus PDFs, Webseiten und Videos und verlinkt jede Quelle.', // TODO(review DE)
        },
        standing: {
          en: 'Prototype, tested on a small question set I wrote myself.',
          de: 'Prototyp, getestet mit einem kleinen, selbst geschriebenen Fragensatz.', // TODO(review DE)
        },
        full: {
          en: "## The problem\n\nResearch material is spread over PDFs, web pages and videos. HERMES puts them in one place, answers questions about them, and links each answer to the page, URL or moment in the video it came from.\n\n## How it works\n\nSearching by meaning can miss exact terms. Searching by keyword can miss rephrased ones. HERMES runs both (BGE-m3 and BM25), merges the two rankings, and uses a second model to reorder the results before an answer is written. Other AI tools can use the same search through an MCP server.\n\n## The decision\n\nI scored HERMES on 20 questions. The share of needed information it found was stuck near 0.65, and tuning didn't move it. So I took the language model out and tested search alone.\n\n## The evidence\n\nSeven of the 20 questions found none of the expected text, and four of those returned no passages at all. \"What is BM25 in information retrieval?\" was one of them.\n\nI then rebuilt the test, added a reference page I wrote, switched to different search models and loosened a filter that could discard every result. After that, search found the expected text for all 20 questions.\n\n## What this doesn't show\n\nI changed the test and the system together, so I can't say how much each one helped. With four sources, and one written for the test, a perfect score only tells me the parts work together. The scored setup was also slow, averaging about 30 seconds a search.",
          de: '## Das Problem\n\nRecherchematerial verteilt sich auf PDFs, Webseiten und Videos. HERMES führt es zusammen, beantwortet Fragen dazu und verlinkt jede Antwort mit der Seite, der URL oder der Stelle im Video, aus der sie stammt.\n\n## So funktioniert es\n\nEine Suche nach Bedeutung kann genaue Begriffe übersehen, eine Stichwortsuche umformulierte. HERMES nutzt beide (BGE-m3 und BM25), führt die Ranglisten zusammen und lässt ein zweites Modell die Ergebnisse neu ordnen, bevor eine Antwort entsteht. Andere KI-Werkzeuge können dieselbe Suche über einen MCP-Server nutzen.\n\n## Die Entscheidung\n\nIch habe HERMES mit 20 Fragen bewertet. Der Anteil der gefundenen nötigen Informationen blieb bei rund 0,65, und Feinabstimmung änderte daran nichts. Also habe ich das Sprachmodell herausgenommen und nur die Suche getestet.\n\n## Die Belege\n\nSieben der 20 Fragen fanden nichts vom erwarteten Text, vier davon lieferten gar keine Passagen. „What is BM25 in information retrieval?“ war eine davon.\n\nDanach habe ich den Test neu aufgebaut, eine selbst geschriebene Referenzseite ergänzt, andere Suchmodelle eingesetzt und einen Filter gelockert, der alle Ergebnisse verwerfen konnte. Seitdem fand die Suche den erwarteten Text für alle 20 Fragen.\n\n## Was das nicht zeigt\n\nIch habe Test und System gleichzeitig geändert und kann deshalb nicht sagen, was wie viel gebracht hat. Bei vier Quellen, davon eine für den Test geschrieben, zeigt ein perfekter Wert nur, dass die Teile zusammenspielen. Der bewertete Aufbau war außerdem langsam, im Schnitt rund 30 Sekunden pro Suche.', // TODO(review DE)
        },
        proof: [
          {
            label: { en: 'The search-only run', de: 'Der Lauf nur mit Suche' },
            href: 'https://github.com/hamdan-ishfaq/HERMES/blob/HEAD/backend/eval/experiments/retrieval_baseline.json',
          },
        ],
        figure: 'retrieval',
        tech: [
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
        coverImage: null,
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
        id: 'case-nexus',
        slug: 'nexus',
        title: 'NEXUS',
        line: {
          en: 'A prototype that sorts incoming email, drafts a reply and queues it for a person to approve.',
          de: 'Ein Prototyp, der eingehende E-Mails sortiert, eine Antwort entwirft und sie zur Freigabe vorlegt.', // TODO(review DE)
        },
        short: {
          en: 'A prototype that sorts incoming email, drafts a reply and queues it for a person to approve.',
          de: 'Ein Prototyp, der eingehende E-Mails sortiert, eine Antwort entwirft und sie zur Freigabe vorlegt.', // TODO(review DE)
        },
        standing: {
          en: 'Prototype, with no automated tests or accuracy figures yet.',
          de: 'Prototyp, noch ohne automatisierte Tests oder Genauigkeitswerte.', // TODO(review DE)
        },
        full: {
          en: "## How it works\n\nSix LangGraph steps handle each email: sort it, gather context, look things up, draft a reply, score the draft and decide where it goes. A draft that scores badly is rewritten with written criticism, up to a limit.\n\n## The decision\n\nA reply should only leave without review if it scores well and belongs to a routine category. In the current version every draft waits for a person.\n\n## Limits\n\nOrder lookups use three made-up orders. The quality score is one model judging another's draft, and I haven't measured how often it is right.",
          de: '## So funktioniert es\n\nSechs LangGraph-Schritte bearbeiten jede E-Mail: einordnen, Kontext sammeln, nachschlagen, Antwort entwerfen, Entwurf bewerten und entscheiden, wohin er geht. Ein schlecht bewerteter Entwurf wird mit schriftlicher Kritik neu geschrieben, bis zu einer Obergrenze.\n\n## Die Entscheidung\n\nEine Antwort soll nur dann ohne Prüfung hinausgehen, wenn sie gut bewertet ist und in eine Routinekategorie fällt. In der aktuellen Version wartet jeder Entwurf auf einen Menschen.\n\n## Grenzen\n\nBestellabfragen nutzen drei erfundene Bestellungen. Bei der Qualitätsbewertung beurteilt ein Modell den Entwurf eines anderen, und ich habe nicht gemessen, wie oft es richtig liegt.', // TODO(review DE)
        },
        tech: [
          tech('LangGraph', 'framework'),
          tech('Python', 'language'),
          tech('Gmail (IMAP and SMTP)', 'cloud'),
        ],
        githubRepo: 'https://github.com/hamdan-ishfaq/NEXUS',
        liveDemoUrl: null,
        coverImage: null,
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
          en: '## The problem\n\nLegal teams often can\'t send client documents to a cloud AI service. The alternative is a small model on their own machine, and a small model can\'t read a whole contract at once. Contracts in my test data ran to about 33,000 characters. Roughly 9,000 fit.\n\n## The decision\n\nI gave the model one narrow job at a time. For each clause on a checklist, JurisGuard searches the whole contract, shows the model the best passages and asks for an exact quote.\n\nI considered an agent that chooses its own steps. I rejected it because a legal review needs a predictable number of steps that someone can audit.\n\n## How it works\n\nEvery quote is checked against the contract text. If it isn\'t there, the system tries once more, then marks the item "not verified". Each step goes into an audit log.\n\nThe same system answers questions on GDPR, German data protection law and the EU AI Act, in English or German, and shows the passages it used. Other tools on the same network can query it through a read-only MCP server.\n\n## The evidence\n\nI fixed the test before running it: 100 contracts, ten clause types, scored once.\n\n| Method | Right out of 1,000 |\n| --- | --- |\n| JurisGuard | 835 |\n| Same model, reading only the opening | 623 |\n| Always answering "missing" | 579 |\n| My earlier rule-based version | 567 |\n\nA typical legal question takes 8.5 seconds to answer on a 6 GB laptop GPU. Instructions hidden inside documents affected 1 of 120 test answers, down from 19.2% before I changed how document text is passed to the model.\n\n## What didn\'t work\n\nJurisGuard is too quick to say "missing": 126 of its 165 mistakes were clauses that were there. On exclusivity clauses it does worse than reading the opening alone.\n\nI also tried to flag answers their sources don\'t support. The best fast option caught under half of the contradictions, so I left it out, and the interface says answers aren\'t checked for this.\n\n## Limits\n\nThe test contracts are American, so German contracts are untested. Search across many contracts only works when the question names one. On the contract questions in LegalBench-RAG it found 48.5% of the right text with a name, and 0.8% without.',
          de: '## Das Problem\n\nMandantendokumente dürfen oft nicht an einen Cloud-KI-Dienst gehen. Die Alternative ist ein kleines Modell auf dem eigenen Rechner, und ein kleines Modell kann keinen ganzen Vertrag auf einmal lesen. Die Verträge in meinen Testdaten hatten rund 33.000 Zeichen. Etwa 9.000 passen hinein.\n\n## Die Entscheidung\n\nDas Modell bekommt immer nur eine eng gefasste Aufgabe. Für jede Klausel einer Checkliste durchsucht JurisGuard den ganzen Vertrag, zeigt dem Modell die besten Passagen und verlangt ein wörtliches Zitat.\n\nIch habe einen Agenten erwogen, der seine Schritte selbst wählt. Dagegen sprach, dass eine rechtliche Prüfung eine vorhersehbare Zahl von Schritten braucht, die jemand nachvollziehen kann.\n\n## So funktioniert es\n\nJedes Zitat wird mit dem Vertragstext abgeglichen. Steht es dort nicht, versucht es das System noch einmal und markiert den Punkt dann als nicht verifiziert. Jeder Schritt landet in einem Audit-Log.\n\nDasselbe System beantwortet Fragen zu DSGVO, deutschem Datenschutzrecht und EU AI Act auf Englisch oder Deutsch und zeigt die verwendeten Passagen. Andere Werkzeuge im selben Netz können es über einen schreibgeschützten MCP-Server abfragen.\n\n## Die Belege\n\nDer Test stand fest, bevor ich ihn ausgeführt habe: 100 Verträge, zehn Klauseltypen, einmal bewertet.\n\n| Methode | Richtig von 1.000 |\n| --- | --- |\n| JurisGuard | 835 |\n| Dasselbe Modell, nur mit dem Vertragsanfang | 623 |\n| Immer mit „fehlt“ antworten | 579 |\n| Meine frühere regelbasierte Version | 567 |\n\nEine typische Rechtsfrage ist auf einer 6-GB-Laptop-GPU in 8,5 Sekunden beantwortet. In Dokumenten versteckte Anweisungen beeinflussten 1 von 120 Testantworten. Vorher waren es 19,2 %, bis ich geändert habe, wie Dokumenttext an das Modell übergeben wird.\n\n## Was nicht funktioniert hat\n\nJurisGuard sagt zu schnell „fehlt“: Bei 126 der 165 Fehler war die Klausel vorhanden. Bei Exklusivitätsklauseln ist es schlechter, als nur den Anfang zu lesen.\n\nIch wollte außerdem Antworten markieren, die ihre Quellen nicht stützen. Die beste schnelle Variante fand weniger als die Hälfte der Widersprüche. Deshalb habe ich sie weggelassen, und die Oberfläche sagt, dass Antworten darauf nicht geprüft werden.\n\n## Grenzen\n\nDie Testverträge sind amerikanisch, deutsche Verträge sind also ungetestet. Die Suche über viele Verträge funktioniert nur, wenn die Frage einen nennt. Bei den Vertragsfragen in LegalBench-RAG fand sie 48,5 % des richtigen Texts mit Namen und 0,8 % ohne.', // TODO(review DE)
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
          tech('PostgreSQL', 'database'),
          tech('Docker', 'tool'),
          tech('MCP', 'tool'),
        ],
        githubRepo: 'https://github.com/hamdan-ishfaq/juris-slm',
        liveDemoUrl: null,
        coverImage: null,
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
        coverImage: null,
        tier: 1,
        order: 5,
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
          en: 'Legal research for courts that runs offline. I lead retrieval in a team of three. In progress.',
          de: 'Rechtsrecherche für Gerichte, die offline läuft. Ich leite das Retrieval in einem Dreierteam. In Arbeit.', // TODO(review DE)
        },
        short: {
          en: 'Legal research for courts that runs without an internet connection.',
          de: 'Rechtsrecherche für Gerichte, die ohne Internetverbindung läuft.', // TODO(review DE)
        },
        standing: {
          en: 'Final-year project in a team of three, in progress. I lead retrieval, the part that finds the right past judgments.',
          de: 'Abschlussprojekt in einem Dreierteam, in Arbeit. Ich leite das Retrieval, also den Teil, der die passenden früheren Urteile findet.', // TODO(review DE)
        },
        full: {
          en: "## The problem\n\nA judgment often rests on earlier judgments, and finding them takes time. The system is meant to run entirely on a court's own computers.\n\n## The decision\n\nRunning offline limits the size of the model we can use, so finding the right passages matters more. We link the citations between cases (GraphRAG), so a search can follow one judgment to the next.\n\n## Where it stands\n\nWe have no retrieval results yet. I will publish them here with the test method.",
          de: '## Das Problem\n\nEin Urteil stützt sich oft auf frühere Urteile, und sie zu finden kostet Zeit. Das System soll vollständig auf den Rechnern eines Gerichts laufen.\n\n## Die Entscheidung\n\nDer Offline-Betrieb begrenzt die Größe des Modells. Umso wichtiger ist es, die richtigen Passagen zu finden. Wir verknüpfen die Zitate zwischen den Fällen (GraphRAG), damit eine Suche von einem Urteil zum nächsten gelangt.\n\n## Stand\n\nEs gibt noch keine Retrieval-Ergebnisse. Ich werde sie hier mit der Testmethode veröffentlichen.', // TODO(review DE)
        },
        tech: [
          tech('GraphRAG', 'tool'),
          tech('Python', 'language'),
          tech('PostgreSQL', 'database'),
        ],
        githubRepo: null,
        liveDemoUrl: null,
        coverImage: null,
        tier: 1,
        order: 2,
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
    cover_image_url: study.coverImage,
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
