/**
 * The section named in the address bar. Arriving at `/#work` directly and returning to it later
 * makes the router join the two (`/#work#work`), so the last part wins and the address is repaired.
 */
export function readHash(): string {
  const parts = window.location.hash.split('#').filter(Boolean);
  const id = parts.at(-1) ?? '';
  if (parts.length > 1) {
    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, '', `${pathname}${search}#${id}`);
  }
  return id;
}
