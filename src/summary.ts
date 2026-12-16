import type { Activity, Rating } from './types';

export type Verdict = 'Baik' | 'Cukup' | 'Perlu perbaikan';

export interface Summary {
  rated: number;
  counts: Record<Rating, number>;
  percent: Record<Rating, number>;
  /** null jika belum ada kegiatan yang dinilai. */
  verdict: Verdict | null;
}

/**
 * Skor = Baik ÷ kegiatan yang sudah dinilai.
 * Baik: skor ≥ 60%. Perlu perbaikan: skor < 40%. Selain itu Cukup.
 */
export function summarize(activities: Activity[]): Summary {
  const counts: Record<Rating, number> = { baik: 0, buruk: 0 };
  for (const a of activities) {
    if (a.rating) counts[a.rating] += 1;
  }
  const rated = counts.baik + counts.buruk;
  if (rated === 0) {
    return { rated, counts, percent: { baik: 0, buruk: 0 }, verdict: null };
  }
  const baik = Math.round((counts.baik / rated) * 100);
  const percent = { baik, buruk: 100 - baik };
  let verdict: Verdict = 'Cukup';
  if (baik >= 60) verdict = 'Baik';
  else if (baik < 40) verdict = 'Perlu perbaikan';
  return { rated, counts, percent, verdict };
}

export const verdictColors: Record<Verdict, { bg: string; fg: string }> = {
  Baik: { bg: '#C4EED0', fg: '#0B5129' },
  Cukup: { bg: '#FFDDB3', fg: '#4A2800' },
  'Perlu perbaikan': { bg: '#FFDAD6', fg: '#93000A' },
};
