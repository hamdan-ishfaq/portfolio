/**
 * The HERMES example: two rankings of the same documents and their real reciprocal rank
 * fusion (k = 60). The documents themselves are illustrative.
 */
export const BY_MEANING = ['A', 'C', 'B', 'E', 'F'];
export const BY_KEYWORD = ['C', 'D', 'A', 'G', 'B'];

function fuse(lists: string[][], k = 60) {
  const scores = new Map<string, number>();
  for (const list of lists) {
    list.forEach((doc, i) => scores.set(doc, (scores.get(doc) ?? 0) + 1 / (k + i + 1)));
  }
  return [...scores].sort((a, b) => b[1] - a[1]).map(([doc]) => doc);
}

export const MERGED = fuse([BY_MEANING, BY_KEYWORD]).slice(0, 5);
