const DAYS_SHORT = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const DAYS_LONG = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const pad = (n: number) => String(n).padStart(2, '0');

/** Tanggal lokal -> 'YYYY-MM-DD'. */
export function toKey(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** 'YYYY-MM-DD' -> Date lokal (jam 00.00). */
export function fromKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(d: Date, days: number): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);
}

/** Contoh: "Senin, 14 Desember 2026". */
export function formatLong(d: Date): string {
  return `${DAYS_LONG[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/** Contoh: "Hari ini, 14 Des 2026" atau "Sen, 7 Des 2026". */
export function formatShort(d: Date, today = new Date()): string {
  const label = toKey(d) === toKey(today) ? 'Hari ini' : DAYS_SHORT[d.getDay()];
  return `${label}, ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;
}

export function monthTitle(year: number, month: number): string {
  return `${MONTHS[month]} ${year}`;
}

export function monthRangeLabel(year: number, month: number): string {
  const last = new Date(year, month + 1, 0).getDate();
  return `1 – ${last} ${MONTHS[month].slice(0, 3)}`;
}

export interface WeekRange {
  /** Urutan minggu di dalam bulan, mulai 1. */
  index: number;
  start: Date;
  end: Date;
  /** Contoh: "Sen 7 – Min 13" atau "Min 1" untuk minggu satu hari. */
  label: string;
}

/**
 * Membagi satu bulan menjadi minggu Senin–Minggu yang tidak melewati batas bulan.
 * Jika bulan berganti sebelum hari Minggu, minggu itu berhenti di akhir bulan,
 * dan hari berikutnya masuk minggu baru di bulan berikutnya.
 */
export function weeksOfMonth(year: number, month: number): WeekRange[] {
  const weeks: WeekRange[] = [];
  const lastDay = new Date(year, month + 1, 0).getDate();
  let day = 1;
  while (day <= lastDay) {
    const start = new Date(year, month, day);
    const daysToSunday = (7 - start.getDay()) % 7; // Minggu = 0
    const endDay = Math.min(day + daysToSunday, lastDay);
    const end = new Date(year, month, endDay);
    const startLabel = `${DAYS_SHORT[start.getDay()]} ${start.getDate()}`;
    const label = endDay === day ? startLabel : `${startLabel} – ${DAYS_SHORT[end.getDay()]} ${end.getDate()}`;
    weeks.push({ index: weeks.length + 1, start, end, label });
    day = endDay + 1;
  }
  return weeks;
}
