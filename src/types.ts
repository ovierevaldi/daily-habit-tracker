export type Rating = 'baik' | 'netral' | 'buruk';

export interface Activity {
  id: string;
  /** Tanggal kegiatan, format YYYY-MM-DD (waktu lokal). */
  date: string;
  name: string;
  note: string;
  /** null = belum dinilai. */
  rating: Rating | null;
  createdAt: number;
}
