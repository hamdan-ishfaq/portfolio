import type { HeroTechItem } from '@/types';

/**
 * Compact hero capability chips (no 3D stack).
 * Fallback used by the admin settings panel when no hero stack is stored.
 */
export const DEFAULT_HERO_TECH_STACK: HeroTechItem[] = [
  { icon: 'code', label: 'Python' },
  { icon: 'database', label: 'PostgreSQL' },
  { icon: 'account_tree', label: 'Airflow' },
  { icon: 'api', label: 'FastAPI' },
  { icon: 'hub', label: 'LangGraph' },
  { icon: 'lan', label: 'MCP' },
  { icon: 'memory', label: 'CUDA' },
  { icon: 'precision_manufacturing', label: 'S/4HANA MM' },
];
