/**
 * DocFlow's status for every order item in the public BPI Challenge 2019 log, by how its invoice
 * is matched. From the project's generated report, `eval/results/rules.md`. The two-way flow
 * (1,044 items) is counted in `all` and has no view of its own.
 */
export const OUTCOMES = ['clean', 'exception', 'open', 'deleted'] as const;
export type Outcome = (typeof OUTCOMES)[number];
export type FlowId = 'all' | 'before' | 'after' | 'consignment';

export const FLOWS: Record<FlowId, Record<Outcome, number>> = {
  all: { clean: 159_660, exception: 40_422, open: 43_151, deleted: 8_501 },
  before: { clean: 138_452, exception: 38_183, open: 36_615, deleted: 7_760 },
  after: { clean: 7_513, exception: 2_238, open: 5_111, deleted: 320 },
  consignment: { clean: 13_398, exception: 0, open: 688, deleted: 412 },
};
