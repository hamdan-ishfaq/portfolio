import type { Locale } from '@/lib/i18n';
import { getCaseStudies, getExperience } from '@/lib/content/profile';

/**
 * Links each listed skill to the roles and projects whose own text mentions it.
 * Nothing is asserted here: a skill with no match in the content simply has no evidence.
 */

export type EvidenceSource = {
  id: string;
  kind: 'role' | 'project';
  title: string;
  /** Role title for roles, empty for projects. */
  detail: string;
  href: string;
};

/** Skills whose label is not the wording used in the project and role text. */
const PATTERNS: Record<string, RegExp> = {
  'Agentic workflows (LangGraph)': /agentic workflow|langgraph/i,
  'RAG and GraphRAG': /\bRAG\b|graphrag|retrieval-augmented/i,
  'MCP servers': /\bMCP\b/,
  'LLM tool-calling': /tool-calling|calls tools/i,
  'RAGAS and benchmark evaluation': /ragas|legalbench/i,
  'Multi-agent systems': /multi-agent/i,
  'ETL pipelines': /\bETL\b/,
  'Data cleaning': /\bclean(ing)?\b/i,
  SQL: /\bSQL\b|postgres/i,
  'PostgreSQL (pgvector)': /postgres/i,
  'Apache Airflow': /airflow/i,
  'On-premise LLM inference': /on-premise|local inference/i,
  'NVIDIA CUDA': /\bCUDA\b/,
  'GPU resource management': /VRAM-aware/i,
  'Django REST': /django/i,
  'NVIDIA Jetson': /jetson/i,
  'NVIDIA DeepStream': /deepstream/i,
  NLP: /\bNLP\b/,
  'demand analysis and forecasting': /demand planning|forecast/i,
  'sales and seasonality analysis': /seasonality/i,
  'optimisation (OR-Tools)': /or-tools/i,
  'dashboards (Plotly Dash, Power BI)': /plotly dash|power bi/i,
};

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function patternFor(skill: string): RegExp {
  return PATTERNS[skill] ?? new RegExp(`\\b${escape(skill)}\\b`, 'i');
}

export type SearchDocument = EvidenceSource & { text: string };

/** Every role and project as one searchable text in the given language. */
export function getDocuments(locale: Locale): SearchDocument[] {
  const roles = getExperience(locale).map((role) => ({
    id: role.id,
    kind: 'role' as const,
    title: role.organization,
    detail: role.title,
    href: `/#role-${role.id}`,
    text: [role.title, role.organization, ...role.description].join(' '),
  }));
  const projects = getCaseStudies(locale).map((study) => ({
    id: study.id,
    kind: 'project' as const,
    title: study.title,
    detail: '',
    href: `/projects/${study.slug}`,
    text: [
      study.title,
      ...study.tech_stack.map((tech) => tech.tag),
      study.short_description,
      study.full_description,
      ...study.metrics,
    ].join(' '),
  }));
  return [...roles, ...projects];
}

/** Matches against the English text, where the patterns are defined; labels follow the locale. */
export function getSkillEvidence(skill: string, locale: Locale): EvidenceSource[] {
  const pattern = patternFor(skill);
  const matches = new Set(
    getDocuments('en')
      .filter((doc) => pattern.test(doc.text))
      .map((doc) => doc.id)
  );
  return getDocuments(locale).filter((doc) => matches.has(doc.id));
}
