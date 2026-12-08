// W40-A: labels in narrow grid cells (the dossier's service record, the medal box) broke inside a word at large text
// ("GESTÄNDNISS/E", "Unterschri/eben"). The cure is fewer, wider columns when the widest word would not fit. Pure
// (no react-native) so node:test covers it; `useWidestWord` in components/WordGrid measures the words on screen.

/** the pieces a line may break between: words, and after a hyphen ("ALTFALL-" / "SERIE") */
export function breakableWords(labels: readonly string[]): string[] {
  const out = new Set<string>();
  for (const l of labels) for (const w of l.split(/\s+/)) for (const p of w.split(/(?<=-)/)) if (p) out.add(p);
  return [...out];
}

/**
 * The most columns (from `options`, tried in order) whose cells still fit the widest word on one line. `inset` is a
 * cell's horizontal padding and borders together. Before anything is measured (width or widest 0) the first option.
 */
export function columnsFor(width: number, widest: number, options: readonly number[], inset = 0): number {
  if (!options.length) return 1;
  if (width <= 0 || widest <= 0) return options[0];
  for (const n of options) if (width / n - inset >= widest) return n;
  return options[options.length - 1];
}
