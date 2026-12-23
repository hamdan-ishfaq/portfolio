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
  /** One line a reader can scan without opening the role. */
  summary: L10n;
  bullets: L10nList;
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
  /** One plain sentence for the home page. */
  line: L10n;
  /** A second fact for the home page: a result, or a limit. */
  aside?: L10n;
  /** How a featured project is laid out on the home page; the others are listed as rows. */
  view?: 'side' | 'close' | 'tool';
  short: L10n;
  full: L10n;
  metrics: L10nList;
  credit: L10nNullable;
  tech: TechStackItem[];
  githubRepo: string | null;
  liveDemoUrl: string | null;
  /** Path under /public, e.g. a real screenshot of the running project. */
  coverImage: string | null;
  /** A real screen recording under /public, with a still from it as the poster. */
  video?: { src: string; poster: string; caption: L10n };
  /** The case study opens with the HERMES diagram instead of a picture. */
  stage?: 'retrieval';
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
      en: "I build data pipelines and AI systems that run on your own hardware. I'm a Data Engineer Intern at Victreat Health Tech, and I'm open to remote roles.",
      de: 'Ich baue Datenpipelines und KI-Systeme, die auf eigener Hardware laufen. Ich bin Data Engineer Intern bei Victreat Health Tech und offen für Remote-Rollen.', // TODO(review DE)
    },
    /** Benchmark figures from the JurisGuard V2 LinkedIn write-up; drawn on its case study. */
    evidence: {
      slug: 'jurisguard-v2',
      title: 'JurisGuard V2',
      caption: {
        en: 'On-premise legal research assistant. One 6 GB laptop GPU, no cloud services.',
        de: 'On-Premise-Rechtsrechercheassistent. Eine 6-GB-Laptop-GPU, keine Cloud-Dienste.', // TODO(review DE)
      },
      figures: [
        {
          value: { en: '83.5%', de: '83,5 %' },
          label: {
            en: 'of 1,000 clause checks correct, across 100 real contracts',
            de: 'von 1.000 Klauselprüfungen korrekt, über 100 echte Verträge', // TODO(review DE)
          },
          compare: {
            en: 'A single AI call gets 62% right. Higher is better.',
            de: 'Ein einzelner KI-Aufruf liegt bei 62 %. Höher ist besser.', // TODO(review DE)
          },
          meter: { value: 83.5, reference: 62, max: 100, better: 'higher' },
        },
        {
          value: { en: '48.5%', de: '48,5 %' },
          label: {
            en: 'of the correct passages found in the top 8 search results',
            de: 'der richtigen Passagen unter den Top-8-Suchergebnissen gefunden', // TODO(review DE)
          },
          compare: {
            en: 'Recall@8 on the public LegalBench-RAG benchmark, 13 points above its baseline.',
            de: 'Recall@8 auf dem öffentlichen LegalBench-RAG-Benchmark, 13 Punkte über der Baseline.', // TODO(review DE)
          },
          meter: { value: 48.5, reference: 35.5, max: 100, better: 'higher' },
        },
        {
          value: { en: '0.8%', de: '0,8 %' },
          label: {
            en: 'of malicious instructions hidden in documents were obeyed',
            de: 'der in Dokumenten versteckten bösartigen Anweisungen wurden befolgt', // TODO(review DE)
          },
          compare: {
            en: '19.2% without the security layer. Lower is better.',
            de: '19,2 % ohne Sicherheitsschicht. Niedriger ist besser.', // TODO(review DE)
          },
          meter: { value: 0.8, reference: 19.2, max: 25, better: 'lower' },
        },
        {
          value: { en: '8.5 s', de: '8,5 s' },
          label: {
            en: 'typical time to a sourced answer, on a laptop GPU',
            de: 'typische Zeit bis zur belegten Antwort, auf einer Laptop-GPU', // TODO(review DE)
          },
          compare: {
            en: '19 in 20 answers arrive within 16.8 s, over 50 questions.',
            de: '19 von 20 Antworten kommen innerhalb von 16,8 s, über 50 Fragen.', // TODO(review DE)
          },
          meter: { value: 8.5, reference: 16.8, max: 20, better: 'range' },
        },
      ],
    },
  },
  about: {
    title: { en: 'About', de: 'Über mich' },
    paragraphs: {
      en: [
        "I'm a final-year Data Science student at NUST SEECS (graduating June 2027). I build data pipelines and AI systems that can run on-premise, where the data has to stay on the organisation's own hardware.",
        "I'm currently a part-time Data Engineer Intern at Victreat Health Tech, working on ETL pipelines, data cleaning and pipeline reliability. Before that I was on the founding engineering team at ASCEND Tower (agentic AI, multi-agent reinforcement learning, digital twins), built a VRAM-aware GPU inference gateway at NUST, and worked on an edge-AI vehicle-inspection system on NVIDIA Jetson at NexPred.",
        "At Fauji Fertilizer Company I analysed ten years of urea and DAP sales to support demand planning. I'm available remotely, with flexible hours for US time zones.",
      ],
      de: [
        'Ich bin Data-Science-Student im Abschlussjahr an der NUST SEECS (Abschluss Juni 2027). Ich baue Datenpipelines und KI-Systeme, die On-Premise laufen können, wenn die Daten auf der eigenen Hardware der Organisation bleiben müssen.', // TODO(review DE)
        'Derzeit bin ich Data Engineer Intern in Teilzeit bei Victreat Health Tech und arbeite an ETL-Pipelines, Datenbereinigung und Pipeline-Zuverlässigkeit. Davor war ich im Gründungs-Engineering-Team bei ASCEND Tower (agentische KI, Multi-Agent-Reinforcement-Learning, digitale Zwillinge), habe an der NUST ein VRAM-bewusstes GPU-Inferenz-Gateway gebaut und bei NexPred an einem Edge-AI-System zur Fahrzeuginspektion auf NVIDIA Jetson gearbeitet.', // TODO(review DE)
        'Bei Fauji Fertilizer Company habe ich zehn Jahre Harnstoff- und DAP-Absatzdaten analysiert, um die Bedarfsplanung zu unterstützen. Ich bin remote verfügbar, mit flexiblen Zeiten für US-Zeitzonen.', // TODO(review DE)
      ],
    },
    /** The home page version: one paragraph, then a link to the full page. */
    statement: {
      en: "I'm a final-year Data Science student at NUST in Islamabad, graduating in June 2027. I build for places where the data has to stay on the organisation's own hardware, and I publish the runs that failed next to the ones that worked.",
      de: 'Ich studiere Data Science im Abschlussjahr an der NUST in Islamabad, Abschluss im Juni 2027. Ich baue für Umgebungen, in denen die Daten auf der eigenen Hardware der Organisation bleiben müssen, und veröffentliche die gescheiterten Läufe neben den gelungenen.', // TODO(review DE)
    },
    /** What the home page names, by area; the full list is on the about page. */
    core: [
      {
        label: { en: 'Data', de: 'Daten' },
        value: {
          en: 'Python, SQL, PostgreSQL, Apache Airflow, Redis, Celery, Power BI',
          de: 'Python, SQL, PostgreSQL, Apache Airflow, Redis, Celery, Power BI',
        },
      },
      {
        label: { en: 'AI', de: 'KI' },
        value: {
          en: 'LangGraph, RAG and GraphRAG, MCP servers, on-premise LLM inference, YOLOv8',
          de: 'LangGraph, RAG und GraphRAG, MCP-Server, On-Premise-LLM-Inferenz, YOLOv8', // TODO(review DE)
        },
      },
      {
        label: { en: 'Backend', de: 'Backend' },
        value: { en: 'FastAPI, Django REST, Docker', de: 'FastAPI, Django REST, Docker' },
      },
      {
        label: { en: 'SAP', de: 'SAP' },
        value: {
          en: 'S/4HANA procurement, sales and logistics, with four SAP Learning badges',
          de: 'S/4HANA: Beschaffung, Vertrieb und Logistik, mit vier SAP-Learning-Badges', // TODO(review DE)
        },
      },
      {
        label: { en: 'Working hours', de: 'Arbeitszeiten' }, // TODO(review DE)
        value: {
          en: 'Remote, with flexible hours for US time zones',
          de: 'Remote, mit flexiblen Zeiten für US-Zeitzonen', // TODO(review DE)
        },
      },
    ],
    facts: [
      {
        label: { en: 'Education', de: 'Studium' },
        value: { en: 'BS Data Science, NUST SEECS', de: 'BS Data Science, NUST SEECS' },
      },
      {
        label: { en: 'Graduating', de: 'Abschluss' },
        value: { en: 'June 2027', de: 'Juni 2027' },
      },
      {
        label: { en: 'Based in', de: 'Standort' },
        value: { en: 'Islamabad, Pakistan', de: 'Islamabad, Pakistan' },
      },
      {
        label: { en: 'Availability', de: 'Verfügbarkeit' },
        value: {
          en: 'Remote, flexible hours for US time zones',
          de: 'Remote, flexible Zeiten für US-Zeitzonen', // TODO(review DE)
        },
      },
    ],
  },
  experience: {
    title: { en: 'Experience', de: 'Erfahrung' },
    items: [
      {
        id: 'victreat',
        title: { en: 'Data Engineer Intern (part-time)', de: 'Data Engineer Intern (Teilzeit)' }, // TODO(review DE)
        organization: 'Victreat Health Tech',
        location: { en: 'Islamabad, Pakistan', de: 'Islamabad, Pakistan' },
        dateRange: { en: 'Dec 2026 - Present', de: 'Dez. 2026 - Heute' },
        startDate: '2026-12-01',
        endDate: null,
        isPresent: true,
        type: 'corporate',
        summary: {
          en: 'ETL pipelines, data cleaning and pipeline reliability.',
          de: 'ETL-Pipelines, Datenbereinigung und Pipeline-Zuverlässigkeit.', // TODO(review DE)
        },
        bullets: {
          en: [
            'Developing ETL pipelines covering data extraction, transformation and loading.',
            'Building data workflows that process, clean and integrate data from different sources.',
            'Focusing on data quality, pipeline reliability and efficient data processing.',
          ],
          de: [
            'Entwicklung von ETL-Pipelines für Datenextraktion, -transformation und -laden.', // TODO(review DE)
            'Aufbau von Daten-Workflows, die Daten aus verschiedenen Quellen verarbeiten, bereinigen und integrieren.', // TODO(review DE)
            'Schwerpunkt auf Datenqualität, Pipeline-Zuverlässigkeit und effizienter Datenverarbeitung.', // TODO(review DE)
          ],
        },
      },
      {
        id: 'ascend-tower',
        title: { en: 'AI Engineer Intern', de: 'AI Engineer Intern' },
        organization: 'ASCEND Tower',
        location: { en: 'Islamabad, Pakistan', de: 'Islamabad, Pakistan' },
        dateRange: { en: 'Sep 2026 - Dec 2026', de: 'Sep. 2026 - Dez. 2026' },
        startDate: '2026-09-01',
        endDate: '2026-12-31',
        isPresent: false,
        type: 'corporate',
        summary: {
          en: 'Founding engineering team: agentic workflows, reinforcement learning and digital twins.',
          de: 'Gründungs-Engineering-Team: agentische Workflows, Reinforcement Learning und digitale Zwillinge.', // TODO(review DE)
        },
        bullets: {
          en: [
            'Founding engineering team member on a proprietary AI engineering platform, contributing to its early technical architecture, system design and engineering direction.',
            'Agentic AI: designed and developed agentic workflows and intelligent system components.',
            'Reinforcement learning and multi-agent systems: learning-based decision policies, coordination and decision-making across autonomous agents.',
            'Digital twin and 3D modelling: digital-twin architecture, 3D environment modelling and simulation-oriented systems, plus system-level hardware integration.',
          ],
          de: [
            'Mitglied des Gründungs-Engineering-Teams einer proprietären KI-Engineering-Plattform; Beiträge zu früher technischer Architektur, Systemdesign und technischer Ausrichtung.', // TODO(review DE)
            'Agentische KI: Entwurf und Entwicklung agentischer Workflows und intelligenter Systemkomponenten.', // TODO(review DE)
            'Reinforcement Learning und Multi-Agent-Systeme: lernbasierte Entscheidungsstrategien, Koordination und Entscheidungsfindung autonomer Agenten.', // TODO(review DE)
            'Digitaler Zwilling und 3D-Modellierung: Digital-Twin-Architektur, 3D-Umgebungsmodellierung und simulationsorientierte Systeme sowie Hardware-Integration auf Systemebene.', // TODO(review DE)
          ],
        },
      },
      {
        id: 'nust-ai-infra',
        title: { en: 'AI Infrastructure Engineer Intern', de: 'AI Infrastructure Engineer Intern' },
        organization: 'National University of Sciences and Technology (NUST)',
        location: { en: 'Islamabad, Pakistan', de: 'Islamabad, Pakistan' },
        dateRange: { en: 'Aug 2026 - Sep 2026', de: 'Aug. 2026 - Sep. 2026' },
        startDate: '2026-08-01',
        endDate: '2026-09-30',
        isPresent: false,
        type: 'corporate',
        summary: {
          en: 'A GPU gateway that sends each ML job to whichever GPU has memory free.',
          de: 'Ein GPU-Gateway, das jeden ML-Job an die GPU mit freiem Speicher schickt.', // TODO(review DE)
        },
        bullets: {
          en: [
            'Designed and implemented a VRAM-aware GPU task router and inference gateway that allocates ML workloads by real-time GPU memory availability.',
            'Built an asynchronous FastAPI gateway that routes workloads dynamically instead of relying on static GPU assignment.',
            'Integrated Redis- and PostgreSQL-backed infrastructure with distributed task execution (Celery, Apache Airflow).',
            'Owned the system architecture, backend implementation and deployment.',
          ],
          de: [
            'Einen VRAM-bewussten GPU-Task-Router und ein Inferenz-Gateway entworfen und umgesetzt, das ML-Workloads nach dem verfügbaren GPU-Speicher in Echtzeit zuweist.', // TODO(review DE)
            'Ein asynchrones FastAPI-Gateway gebaut, das Workloads dynamisch verteilt statt fester GPU-Zuweisung.', // TODO(review DE)
            'Redis- und PostgreSQL-gestützte Infrastruktur mit verteilter Task-Ausführung (Celery, Apache Airflow) integriert.', // TODO(review DE)
            'Verantwortung für Systemarchitektur, Backend-Implementierung und Deployment.', // TODO(review DE)
          ],
        },
      },
      {
        id: 'ffc-ict',
        title: {
          en: 'ICT Intern, SAP and Data Analytics',
          de: 'ICT-Praktikant, SAP und Datenanalyse',
        },
        organization: 'Fauji Fertilizer Company Limited (FFC)',
        location: { en: 'Lahore, Pakistan', de: 'Lahore, Pakistan' },
        dateRange: { en: 'Jun 2026 - Jul 2026', de: 'Jun. 2026 - Jul. 2026' },
        startDate: '2026-06-01',
        endDate: '2026-07-31',
        isPresent: false,
        type: 'corporate',
        summary: {
          en: 'SAP S/4HANA process work, and ten years of sales analysed for demand planning.',
          de: 'SAP-S/4HANA-Prozessarbeit und zehn Jahre Absatzdaten, analysiert für die Bedarfsplanung.', // TODO(review DE)
        },
        bullets: {
          en: [
            'Worked in a live SAP S/4HANA environment across Materials Management, Sales & Distribution and Logistics Execution: delivery-block diagnosis, document-flow analysis and master-data validation across Procure-to-Pay and Order-to-Cash.',
            "Provided baseline current-state documentation supporting FFC's ‘RISE with SAP’ transformation.",
            'Wrote a 14-document SAP S/4HANA knowledge base covering procurement, order-to-cash, shipping and receiving, turning undocumented know-how into onboarding material.',
            'Analysed 10 years of company urea and DAP sales by period, region and company: seasonality, market-share movements and a forecast of which regions and periods would peak, turned into recommendations for demand planning and regional warehouse stocking.',
            'Built a market-intelligence dashboard (Plotly Dash prototype, Power BI final deliverable).',
          ],
          de: [
            'In einer live SAP S/4HANA-Umgebung über Materials Management, Sales & Distribution und Logistics Execution gearbeitet: Diagnose von Liefersperren, Belegflussanalyse und Stammdatenprüfung in Procure-to-Pay und Order-to-Cash.', // TODO(review DE)
            'Basisdokumentation des Ist-Zustands als Unterstützung für FFCs „RISE with SAP“-Transformation bereitgestellt.', // TODO(review DE)
            'Eine SAP-S/4HANA-Wissensbasis aus 14 Dokumenten zu Beschaffung, Order-to-Cash, Versand und Wareneingang verfasst, die undokumentiertes Wissen in Onboarding-Material überführt.', // TODO(review DE)
            '10 Jahre Harnstoff- und DAP-Absatzdaten des Unternehmens nach Zeitraum, Region und Gesellschaft analysiert: Saisonalität, Marktanteilsbewegungen und eine Prognose, welche Regionen und Zeiträume ihren Höhepunkt erreichen, übersetzt in Empfehlungen für Bedarfsplanung und regionale Lagerbestückung.', // TODO(review DE)
            'Ein Marktintelligenz-Dashboard erstellt (Plotly-Dash-Prototyp, Power BI als finales Deliverable).', // TODO(review DE)
          ],
        },
      },
      {
        id: 'nexpred-ai',
        title: { en: 'Applied AI Engineer Intern', de: 'Applied AI Engineer Intern' },
        organization: 'NexPred Solutions',
        location: { en: 'Lahore, Pakistan (remote)', de: 'Lahore, Pakistan (remote)' },
        dateRange: { en: 'Apr 2026 - May 2026', de: 'Apr. 2026 - Mai 2026' },
        startDate: '2026-04-01',
        endDate: '2026-05-31',
        isPresent: false,
        type: 'corporate',
        summary: {
          en: 'Computer vision on NVIDIA Jetson for automated vehicle inspection.',
          de: 'Computer Vision auf NVIDIA Jetson für die automatisierte Fahrzeuginspektion.', // TODO(review DE)
        },
        bullets: {
          en: [
            'Contributed to an edge-AI computer vision system for automated vehicle inspection (Truck Checker, truckchecker.ai) on NVIDIA Jetson with YOLOv8 and NVIDIA DeepStream.',
            'Worked on the vision pipeline from camera ingestion to per-wheel model predictions, including wheel-nut status detection and red-indicator confirmation.',
            'Contributed NLP components and integrated them into broader AI application workflows.',
          ],
          de: [
            'An einem Edge-AI-Computer-Vision-System zur automatisierten Fahrzeuginspektion (Truck Checker, truckchecker.ai) auf NVIDIA Jetson mit YOLOv8 und NVIDIA DeepStream mitgearbeitet.', // TODO(review DE)
            'An der Vision-Pipeline von der Kameraerfassung bis zu Modellvorhersagen pro Rad gearbeitet, einschließlich Erkennung des Radmutternstatus und Bestätigung roter Indikatoren.', // TODO(review DE)
            'NLP-Komponenten beigetragen und in übergreifende KI-Anwendungs-Workflows integriert.', // TODO(review DE)
          ],
        },
      },
    ] satisfies ExperienceItem[],
  },
  capabilities: {
    title: { en: 'Capabilities', de: 'Kompetenzen' },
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
    title: {
      en: 'Credentials & Professional Development',
      de: 'Nachweise & berufliche Weiterbildung', // TODO(review DE)
    },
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
  /**
   * Honest notes: limits and failures stated in the LinkedIn posts and case studies, shown
   * on the case study each one is about.
   * Every line must trace to a real source; nothing here is invented for tone.
   */
  notes: {
    items: [
      {
        id: 'jurisguard-check',
        source: 'JurisGuard V2',
        slug: 'jurisguard-v2',
        text: {
          en: "I built a check for unsupported answers. It didn't work well enough to ship, so the interface says what it checks and what it doesn't.",
          de: 'Ich habe eine Prüfung auf nicht belegte Antworten gebaut. Sie war nicht gut genug für den Einsatz, daher sagt die Oberfläche, was sie prüft und was nicht.', // TODO(review DE)
        },
      },
      {
        id: 'jurisguard-retrieval',
        source: 'JurisGuard V2',
        slug: 'jurisguard-v2',
        text: {
          en: 'The 48.5% Recall@8 on LegalBench-RAG only holds when the question names its contract. I publish the failed runs next to the good ones.',
          de: 'Die 48,5 % Recall@8 auf LegalBench-RAG gelten nur, wenn die Frage ihren Vertrag nennt. Die fehlgeschlagenen Läufe veröffentliche ich neben den guten.', // TODO(review DE)
        },
      },
      {
        id: 'hermes-gold-set',
        source: 'HERMES',
        slug: 'hermes',
        text: {
          en: 'The RAGAS scores come from a 20-question gold set I wrote myself. It is small and self-authored, so read them as direction, not as a benchmark.',
          de: 'Die RAGAS-Werte stammen aus einem selbst geschriebenen Gold-Set mit 20 Fragen. Es ist klein und selbst erstellt, daher sind die Werte eine Richtung, keine Benchmark.', // TODO(review DE)
        },
      },
    ],
  },
  caseStudies: {
    title: { en: 'Projects', de: 'Projekte' },
    items: [
      {
        id: 'case-haulrank',
        slug: 'haulrank',
        title: 'HaulRank',
        line: {
          en: 'Ranks freight loads for small carriers with a score you can reproduce. The AI explains the number and never sets it.',
          de: 'Bewertet Frachten für kleine Speditionen mit einem reproduzierbaren Score. Die KI erklärt die Zahl, sie setzt sie nie.', // TODO(review DE)
        },
        aside: {
          en: 'All 183 of its adversarial end-to-end tests pass.',
          de: 'Alle 183 adversarialen End-to-End-Tests sind bestanden.', // TODO(review DE)
        },
        view: 'close',
        short: {
          en: 'A deterministic load scoring and dispatch ranking system for small carriers. It solves real routing and freight audit bottlenecks with OR-Tools (CP-SAT MIP) and Hungarian algorithms for fleet optimization, with an LLM solely for parsing intent and tool-calling.',
          // TODO(confirm): previously said "Inspired by live logistics at FFC".
          de: 'Ein deterministisches Lastbewertungs- und Dispatch-Ranking-System für kleine Frachtführer. Es löst Routing- und Frachtaudit-Engpässe mit OR-Tools (CP-SAT MIP) und Hungarian-Algorithmen zur Flottenoptimierung; ein LLM dient ausschließlich dem Parsen von Absichten und Tool-Calling.', // TODO(review DE)
        },
        full: {
          en: 'HaulRank applies freight discipline to load ranking: every score is reproducible, every assignment has a state, and AI never invents the number. Scoring is deterministic pure Python, with no LLM in the score path. The LLM only parses intent, calls tools, or narrates stored numbers.',
          de: 'HaulRank wendet Frachtdisziplin auf das Last-Ranking an: jede Bewertung ist reproduzierbar, jede Zuweisung hat einen Status und die KI erfindet niemals die Zahl. Die Bewertung ist deterministisches reines Python ohne LLM im Score-Pfad. Das LLM parst nur Absichten, ruft Tools auf oder erzählt gespeicherte Zahlen.', // TODO(review DE)
        },
        metrics: {
          en: [
            '183/183 adversarial E2E tests passed',
            'Deterministic pure Python engine (no LLM in the score path)',
          ],
          de: [
            '183/183 adversarial E2E-Tests bestanden', // TODO(review DE)
            'Deterministische reine Python-Engine (kein LLM im Score-Pfad)', // TODO(review DE)
          ],
        },
        credit: null,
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
        coverImage: '/projects/haulrank.png',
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
          en: 'Ten years of fertilizer sales, analysed to plan regional warehouse stock.',
          de: 'Zehn Jahre Düngemittelabsatz, analysiert für die regionale Lagerplanung.', // TODO(review DE)
        },
        short: {
          en: 'Descriptive and lightly predictive analysis of 10 years of company urea and DAP sales by period, region and company, plus a market-intelligence dashboard, to support regional warehouse stocking. Company data not published for confidentiality.',
          de: 'Deskriptive und leicht prädiktive Analyse von 10 Jahren Harnstoff- und DAP-Absatzdaten des Unternehmens nach Zeitraum, Region und Gesellschaft, plus ein Marktintelligenz-Dashboard zur Unterstützung der regionalen Lagerbestückung. Unternehmensdaten aus Vertraulichkeitsgründen nicht veröffentlicht.', // TODO(review DE)
        },
        full: {
          en: 'Method (company data not disclosed):\n\n- Source: 10 years of company urea and DAP sales by period, region and company.\n- Descriptive analysis: seasonality by fertilizer type, and market-share peaks.\n- Predictive part: a small model forecasting which regions and periods would peak.\n- Dashboard: Plotly Dash prototype, then a Power BI final deliverable.\n\nPurpose: supply chain planning for regional warehouse stocking.\n\nCompany data not published for confidentiality.',
          de: 'Methode (Unternehmensdaten nicht offengelegt):\n\n- Quelle: 10 Jahre Harnstoff- und DAP-Absatzdaten des Unternehmens nach Zeitraum, Region und Gesellschaft.\n- Deskriptive Analyse: Saisonalität nach Düngemitteltyp und Marktanteilsspitzen.\n- Prädiktiver Teil: ein kleines Modell, das prognostiziert, welche Regionen und Zeiträume ihren Höhepunkt erreichen.\n- Dashboard: Plotly-Dash-Prototyp, danach ein Power-BI-Deliverable.\n\nZweck: Supply-Chain-Planung für die regionale Lagerbestückung.\n\nUnternehmensdaten aus Vertraulichkeitsgründen nicht veröffentlicht.', // TODO(review DE)
        },
        metrics: {
          en: ['Company data not published for confidentiality.'],
          de: ['Unternehmensdaten aus Vertraulichkeitsgründen nicht veröffentlicht.'], // TODO(review DE)
        },
        credit: null,
        tech: [tech('Python', 'language'), tech('Plotly Dash', 'tool'), tech('Power BI', 'tool')],
        githubRepo: null,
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
        id: 'case-hermes',
        slug: 'hermes',
        title: 'HERMES',
        line: {
          en: 'Searches documents by meaning and by keyword, merges the two rankings, then reranks before answering.',
          de: 'Durchsucht Dokumente nach Bedeutung und nach Stichwort, führt beide Ranglisten zusammen und sortiert sie vor der Antwort neu.', // TODO(review DE)
        },
        view: 'tool',
        stage: 'retrieval',
        short: {
          en: 'Hybrid retrieval-augmented generation: BGE-m3 dense retrieval, BM25 lexical search, reciprocal rank fusion (RRF) and a cross-encoder, exposed through an MCP server.',
          de: 'Hybride Retrieval-Augmented Generation: dichte BGE-m3-Suche, lexikalische BM25-Suche, Reciprocal Rank Fusion (RRF) und ein Cross-Encoder, bereitgestellt über einen MCP-Server.', // TODO(review DE)
        },
        full: {
          en: 'HERMES is a hybrid retrieval-augmented generation system combining BGE-m3 dense retrieval, BM25 lexical search, reciprocal rank fusion (RRF) and a cross-encoder reranker, exposed through an MCP server. Evaluated with RAGAS on a 20-question gold set I wrote: the set is small and self-authored, so the scores are directional rather than a formal benchmark.',
          de: 'HERMES ist ein hybrides Retrieval-Augmented-Generation-System, das dichte BGE-m3-Suche, lexikalische BM25-Suche, Reciprocal Rank Fusion (RRF) und einen Cross-Encoder-Reranker kombiniert und über einen MCP-Server bereitgestellt wird. Mit RAGAS auf einem von mir erstellten 20-Fragen-Gold-Set bewertet: Das Set ist klein und selbst erstellt, daher sind die Werte richtungsweisend und keine formale Benchmark.', // TODO(review DE)
        },
        metrics: {
          en: [
            'Faithfulness: 1.00',
            'Answer relevancy: 0.87',
            'Context precision: 0.83',
            'Context recall: 1.00',
            'RAGAS on a 20-question gold set I authored (small, self-authored).',
          ],
          de: [
            'Treue (Faithfulness): 1.00', // TODO(review DE)
            'Antwortrelevanz: 0.87', // TODO(review DE)
            'Kontextpräzision: 0.83', // TODO(review DE)
            'Kontextabdeckung (Recall): 1.00', // TODO(review DE)
            'RAGAS auf einem von mir erstellten 20-Fragen-Gold-Set (klein, selbst erstellt).', // TODO(review DE)
          ],
        },
        credit: null,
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
        order: 2,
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
          en: 'A six-node agent pipeline and MCP server that works with a Gmail inbox.',
          de: 'Eine Agenten-Pipeline mit sechs Knoten und MCP-Server für ein Gmail-Postfach.', // TODO(review DE)
        },
        short: {
          en: '6-node LangGraph pipeline and MCP server with Gmail integration for structured agentic workflows.',
          de: '6-Knoten-LangGraph-Pipeline und MCP-Server mit Gmail-Integration für strukturierte agentische Workflows.', // TODO(review DE)
        },
        full: {
          en: 'NEXUS is a 6-node LangGraph pipeline and MCP server with Gmail integration. Verified with component checks, unit tests, and end-to-end coverage.',
          de: 'NEXUS ist eine 6-Knoten-LangGraph-Pipeline und ein MCP-Server mit Gmail-Integration. Verifiziert mit Komponenten-Checks, Unit-Tests und End-to-End-Abdeckung.', // TODO(review DE)
        },
        metrics: {
          en: ['25/25 component checks', '36 unit tests', '19/19 E2E tests'],
          de: ['25/25 Komponenten-Checks', '36 Unit-Tests', '19/19 E2E-Tests'], // TODO(review DE)
        },
        credit: null,
        tech: [
          tech('LangGraph', 'framework'),
          tech('Python', 'language'),
          tech('MCP', 'tool'),
          tech('Gmail API', 'cloud'),
        ],
        githubRepo: 'https://github.com/hamdan-ishfaq/NEXUS',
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
        id: 'case-jurisguard-v2',
        slug: 'jurisguard-v2',
        title: 'JurisGuard V2',
        line: {
          en: 'Answers questions on EU and German law and checks contracts for missing clauses, on one laptop GPU with no cloud services.',
          de: 'Beantwortet Fragen zu EU- und deutschem Recht und prüft Verträge auf fehlende Klauseln, auf einer Laptop-GPU ohne Cloud-Dienste.', // TODO(review DE)
        },
        aside: {
          en: "I also built a check for unsupported answers. It didn't work well enough to ship, and the interface says so.",
          de: 'Ich habe auch eine Prüfung auf unbelegte Antworten gebaut. Sie war nicht gut genug für den Einsatz, und das steht so in der Oberfläche.', // TODO(review DE)
        },
        view: 'side',
        short: {
          en: 'A legal research assistant that runs on one 6 GB laptop GPU with no cloud services. It answers questions on GDPR, German data protection law and the EU AI Act with the passages it used, and flags missing standard clauses in uploaded contracts.',
          de: 'Ein Rechtsrechercheassistent, der auf einer einzigen 6-GB-Laptop-GPU ohne Cloud-Dienste läuft. Er beantwortet Fragen zu DSGVO, deutschem Datenschutzrecht und dem EU AI Act mit den verwendeten Passagen und erkennt fehlende Standardklauseln in hochgeladenen Verträgen.', // TODO(review DE)
        },
        full: {
          en: "JurisGuard V2 is an on-premise legal research assistant built for documents that should never go into a cloud chatbot. It runs on a single 6 GB laptop GPU with local inference and no cloud services.\n\n- Questions on GDPR, BDSG and the EU AI Act stream back with the passages used.\n- Contract review: upload a contract and it lists missing standard clauses and quotes the ones it found.\n- Per-matter document workspaces with confidentiality levels, role-based access and an audit log.\n- A graph of how laws cite each other.\n- English and German interface, PDF and Markdown export.\n- A read-only, token-authenticated MCP server so other on-premise systems can query it.\n\nThe design is aligned to GDPR, BDSG and BSI requirements; it is not certified compliant. A check for unsupported answers did not work well enough to ship, so the interface states what it checks and what it doesn't.",
          de: 'JurisGuard V2 ist ein On-Premise-Rechtsrechercheassistent für Dokumente, die nie in einen Cloud-Chatbot gehören. Er läuft auf einer einzigen 6-GB-Laptop-GPU mit lokaler Inferenz und ohne Cloud-Dienste.\n\n- Fragen zu DSGVO, BDSG und EU AI Act werden mit den verwendeten Passagen gestreamt beantwortet.\n- Vertragsprüfung: Ein hochgeladener Vertrag wird auf fehlende Standardklauseln geprüft; gefundene Klauseln werden zitiert.\n- Dokumenten-Workspaces pro Mandat mit Vertraulichkeitsstufen, rollenbasierter Zugriff und Audit-Log.\n- Ein Graph, wie Gesetze aufeinander verweisen.\n- Oberfläche auf Englisch und Deutsch, Export als PDF und Markdown.\n- Ein schreibgeschützter, tokenauthentifizierter MCP-Server, über den andere On-Premise-Systeme Abfragen stellen können.\n\nDas Design orientiert sich an DSGVO, BDSG und BSI; es ist nicht zertifiziert konform. Eine Prüfung auf nicht belegte Antworten funktionierte nicht gut genug für den Einsatz, daher zeigt die Oberfläche an, was sie prüft und was nicht.', // TODO(review DE)
        },
        metrics: {
          en: [
            'Clause review: 83.5% of 1,000 checks correct across 100 real contracts, vs 62% for a single LLM call',
            'Retrieval: 48.5% Recall@8 on LegalBench-RAG, 13 points above the baseline, when the question names its contract',
            'Hidden instructions in uploaded documents: followed 0.8% of the time with the security layer, vs 19.2% without',
            'Latency: 8.5 s typical, 16.8 s at the slow end, over 50 questions',
            '250+ unit, 48 end-to-end and 16 browser tests',
          ],
          de: [
            'Klauselprüfung: 83,5 % von 1.000 Prüfungen korrekt über 100 echte Verträge, gegenüber 62 % mit einem einzelnen LLM-Aufruf', // TODO(review DE)
            'Retrieval: 48,5 % Recall@8 auf LegalBench-RAG, 13 Punkte über der Baseline, wenn die Frage ihren Vertrag nennt', // TODO(review DE)
            'Versteckte Anweisungen in hochgeladenen Dokumenten: mit Sicherheitsschicht in 0,8 % der Fälle befolgt, ohne in 19,2 %', // TODO(review DE)
            'Latenz: typisch 8,5 s, 16,8 s im langsamen Bereich, über 50 Fragen', // TODO(review DE)
            '250+ Unit-, 48 End-to-End- und 16 Browser-Tests', // TODO(review DE)
          ],
        },
        credit: null,
        tech: [
          tech('Python', 'language'),
          tech('PostgreSQL', 'database'),
          tech('Docker', 'tool'),
          tech('MCP', 'tool'),
        ],
        githubRepo: 'https://github.com/hamdan-ishfaq/juris-slm',
        liveDemoUrl: null,
        coverImage: '/projects/jurisguard/answer.jpg',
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
          en: 'Parses and matches CVs in bulk. Two-person university project; I built the pipeline.',
          de: 'Liest und vergleicht Lebensläufe in großer Zahl. Uniprojekt zu zweit; die Pipeline habe ich gebaut.', // TODO(review DE)
        },
        short: {
          en: 'Asynchronous CV parsing and matching pipeline for high-volume candidate screening workflows. Two-person university project; I built the pipeline.',
          de: 'Asynchrone Lebenslauf-Parsing- und Matching-Pipeline für Screening-Workflows mit hohem Volumen. Zwei-Personen-Universitätsprojekt; die Pipeline habe ich gebaut.', // TODO(review DE)
        },
        full: {
          en: 'TALASH is an asynchronous CV parsing and matching pipeline built with FastAPI, Celery, Redis, Postgres and OpenRouter. It was a two-person university project; I built the pipeline.',
          de: 'TALASH ist eine asynchrone Lebenslauf-Parsing- und Matching-Pipeline, gebaut mit FastAPI, Celery, Redis, Postgres und OpenRouter. Es war ein Zwei-Personen-Universitätsprojekt; die Pipeline habe ich gebaut.', // TODO(review DE)
        },
        metrics: {
          en: [],
          de: [],
        },
        credit: {
          en: 'Two-person university project; I built the pipeline.',
          de: 'Zwei-Personen-Universitätsprojekt; die Pipeline habe ich gebaut.', // TODO(review DE)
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
        title: 'Offline Judicial AI (Final Year Project)',
        line: {
          en: 'Offline legal research for courts. I lead retrieval in a team of three.',
          de: 'Offline-Rechtsrecherche für Gerichte. Ich leite das Retrieval in einem Dreierteam.', // TODO(review DE)
        },
        short: {
          en: 'Secure, Offline AI System for Legal Research and Workflow Support in Judicial Environments. A three-person team where I lead the GraphRAG and retriever work. In progress.',
          de: 'Sicheres, Offline-KI-System für juristische Recherche und Workflow-Unterstützung in Justizumgebungen. Ein Drei-Personen-Team, in dem ich die GraphRAG- und Retriever-Arbeit leite. In Arbeit.', // TODO(review DE)
        },
        full: {
          en: 'An in-progress final-year project: a secure, offline AI system for legal research and workflow support in judicial environments. It is a three-person team, and I lead the GraphRAG and retriever work, focused on grounded legal retrieval. No outcome claims yet.',
          de: 'Ein laufendes Abschlussprojekt: ein sicheres, Offline-KI-System für juristische Recherche und Workflow-Unterstützung in Justizumgebungen. Es ist ein Drei-Personen-Team, und ich leite die GraphRAG- und Retriever-Arbeit mit Fokus auf fundiertes juristisches Retrieval. Noch keine Ergebnisaussagen.', // TODO(review DE)
        },
        metrics: { en: [], de: [] },
        credit: null,
        tech: [
          tech('GraphRAG', 'tool'),
          tech('Python', 'language'),
          tech('PostgreSQL', 'database'),
        ],
        githubRepo: null,
        liveDemoUrl: null,
        coverImage: null,
        tier: 1,
        order: 6,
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
  metrics: string[];
  line: string;
  aside?: string;
  view?: 'side' | 'close' | 'tool';
  stage?: 'retrieval';
  credit?: string;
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
    metrics: study.metrics[locale],
    line: study.line[locale],
    ...(study.stage ? { stage: study.stage } : {}),
    ...(study.aside ? { aside: study.aside[locale] } : {}),
    ...(study.view ? { view: study.view } : {}),
    ...(study.credit ? { credit: study.credit[locale] } : {}),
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
    description: item.bullets[locale],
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
