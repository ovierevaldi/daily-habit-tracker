import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Activity } from './types';

const KEY = 'giatku.activities.v1';

export async function loadActivities(): Promise<Activity[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Activity[]) : [];
  } catch {
    return [];
  }
}

export async function saveActivities(activities: Activity[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(activities));
}
