import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { loadActivities, saveActivities } from './storage';
import type { Activity, Rating } from './types';

interface ActivitiesValue {
  activities: Activity[];
  loaded: boolean;
  addActivity: (input: { name: string; date: string; note: string }) => void;
  updateActivity: (id: string, input: { name: string; date: string; note: string }) => void;
  rateActivity: (id: string, rating: Rating) => void;
  removeActivity: (id: string) => void;
}

const ActivitiesContext = createContext<ActivitiesValue | null>(null);

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function ActivitiesProvider({ children }: { children: React.ReactNode }) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loaded, setLoaded] = useState(false);
  const skipFirstSave = useRef(true);

  useEffect(() => {
    loadActivities()
      .then(setActivities)
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }
    saveActivities(activities).catch((e) => console.warn('Gagal menyimpan kegiatan', e));
  }, [activities, loaded]);

  const addActivity = useCallback<ActivitiesValue['addActivity']>(({ name, date, note }) => {
    setActivities((prev) => [
      ...prev,
      { id: newId(), name: name.trim(), date, note: note.trim(), rating: null, createdAt: Date.now() },
    ]);
  }, []);

  const updateActivity = useCallback<ActivitiesValue['updateActivity']>((id, { name, date, note }) => {
    setActivities((prev) =>
      prev.map((a) => (a.id === id ? { ...a, name: name.trim(), date, note: note.trim() } : a)),
    );
  }, []);

  const rateActivity = useCallback((id: string, rating: Rating) => {
    setActivities((prev) => prev.map((a) => (a.id === id ? { ...a, rating } : a)));
  }, []);

  const removeActivity = useCallback((id: string) => {
    setActivities((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const value = useMemo(
    () => ({ activities, loaded, addActivity, updateActivity, rateActivity, removeActivity }),
    [activities, loaded, addActivity, updateActivity, rateActivity, removeActivity],
  );

  return <ActivitiesContext.Provider value={value}>{children}</ActivitiesContext.Provider>;
}

export function useActivities(): ActivitiesValue {
  const ctx = useContext(ActivitiesContext);
  if (!ctx) throw new Error('useActivities harus dipakai di dalam ActivitiesProvider');
  return ctx;
}
