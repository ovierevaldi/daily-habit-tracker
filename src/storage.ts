import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Activity } from './types';

const KEY = 'giatku.activities.v1';

export async function loadActivities(): Promise<Activity[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Versi lama punya penilaian 'netral'; sekarang dianggap belum dinilai.
    return (parsed as Activity[]).map((a) =>
      a.rating === 'baik' || a.rating === 'buruk' ? a : { ...a, rating: null },
    );
  } catch {
    return [];
  }
}

export async function saveActivities(activities: Activity[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(activities));
}
