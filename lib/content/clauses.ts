import type { L10n } from '@/lib/content/profile';

/**
 * JurisGuard's clause test: ten clause types, each checked in the same 100 contracts.
 * `[right, called missing by mistake, other error]` per method, taken from
 * `eval/reports/gap_agent_2026-11/cuad_test_per_clause.json` in the public repository.
 * The source holds totals only, so no square stands for one particular contract.
 */
export type Method = 'agent' | 'opening' | 'missing';
type Split = readonly [right: number, missed: number, other: number];
export type Clause = { id: string; name: L10n } & Record<Method, Split>;

export const METHODS: readonly Method[] = ['agent', 'opening', 'missing'];

const clause = (
  id: string,
  en: string,
  de: string, // TODO(review DE). Soft hyphens, because browsers differ in what they can hyphenate.
  agent: Split,
  opening: Split,
  alwaysMissing: number
): Clause => ({
  id,
  name: { en, de },
  agent,
  opening,
  missing: [alwaysMissing, 100 - alwaysMissing, 0],
});

export const CLAUSES: readonly Clause[] = [
  clause('law', 'Governing law', 'Anwendbares Recht', [95, 3, 2], [26, 74, 0], 12),
  clause('insurance', 'Insurance', 'Versiche\u00adrung', [92, 5, 3], [74, 26, 0], 73),
  clause('audit', 'Audit rights', 'Prüfrechte', [90, 8, 2], [59, 40, 1], 54),
  clause('warranty', 'Warranty duration', 'Garantie\u00addauer', [90, 8, 2], [79, 21, 0], 78),
  clause('control', 'Change of control', 'Kontroll\u00adwechsel', [83, 6, 11], [82, 18, 0], 82),
  clause('compete', 'Non-compete', 'Wettbewerbs\u00adverbot', [83, 12, 5], [78, 21, 1], 75),
  clause(
    'termination',
    'Termination for convenience',
    'Ordentliche Kündigung',
    [79, 12, 9],
    [67, 30, 3],
    65
  ),
  clause('assignment', 'Anti-assignment', 'Abtretungs\u00adverbot', [77, 20, 3], [33, 64, 3], 30),
  clause('liability', 'Cap on liability', 'Haftungs\u00adobergrenze', [77, 22, 1], [46, 54, 0], 42),
  clause('exclusivity', 'Exclusivity', 'Exklusivi\u00adtät', [69, 30, 1], [79, 20, 1], 68),
];

export const totalRight = (method: Method) =>
  CLAUSES.reduce((sum, item) => sum + item[method][0], 0);
