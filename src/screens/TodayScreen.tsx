import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Appbar, Card, FAB, Text, useTheme } from 'react-native-paper';
import { useActivities } from '../ActivitiesContext';
import { ActivityCard } from '../components/ActivityCard';
import { AddActivityModal } from '../components/AddActivityModal';
import { CalendarModal } from '../components/CalendarModal';
import { RatingBar } from '../components/RatingBar';
import { formatLong, fromKey, toKey } from '../date';
import { summarize } from '../summary';
import { ratingColors, ratingLabels } from '../theme';
import type { Activity, Rating } from '../types';

export function TodayScreen() {
  const theme = useTheme();
  const { activities, loaded, addActivity, updateActivity, rateActivity, removeActivity } = useActivities();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Activity | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const todayKey = toKey(new Date());
  const [selectedKey, setSelectedKey] = useState(todayKey);
  const isToday = selectedKey === todayKey;
  const selectedDate = fromKey(selectedKey);

  const todays = useMemo(
    () => activities.filter((a) => a.date === selectedKey).sort((a, b) => a.createdAt - b.createdAt),
    [activities, selectedKey],
  );
  const markedDates = useMemo(() => new Set(activities.map((a) => a.date)), [activities]);
  const summary = summarize(todays);
  const unrated = todays.length - summary.rated;

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.Content
          title={
            <View>
              <Text variant="titleLarge">GiatKu</Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {isToday ? 'Hari ini' : formatLong(selectedDate)}
              </Text>
            </View>
          }
        />
        <Appbar.Action icon="calendar-month-outline" accessibilityLabel="Pilih tanggal" onPress={() => setCalendarOpen(true)} />
      </Appbar.Header>

      {!loaded ? (
        <ActivityIndicator style={styles.loading} />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Card mode="contained" style={{ backgroundColor: theme.colors.secondaryContainer }}>
            <Card.Content style={styles.summary}>
              <View style={styles.summaryHeader}>
                <Text variant="titleMedium">{isToday ? 'Penilaian hari ini' : 'Penilaian'}</Text>
                <Text variant="bodyMedium">{todays.length} kegiatan</Text>
              </View>
              <RatingBar percent={summary.percent} height={12} />
              <View style={styles.legend}>
                {(['baik', 'buruk'] as Rating[]).map((r) => (
                  <View key={r} style={styles.legendItem}>
                    <View style={[styles.dot, { backgroundColor: ratingColors[r].solid }]} />
                    <Text variant="bodyMedium">
                      {summary.counts[r]} {ratingLabels[r]}
                    </Text>
                  </View>
                ))}
              </View>
              {unrated > 0 && <Text variant="bodySmall">{unrated} kegiatan belum dinilai</Text>}
            </Card.Content>
          </Card>

          <Text variant="titleSmall" style={[styles.sectionTitle, { color: theme.colors.onSurfaceVariant }]}>
            Kegiatan
          </Text>

          {todays.length === 0 ? (
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              {isToday ? 'Belum ada kegiatan hari ini.' : 'Belum ada kegiatan di tanggal ini.'} Tekan "Tambah kegiatan" untuk mulai mencatat.
            </Text>
          ) : (
            todays.map((a) => (
              <ActivityCard
                key={a.id}
                activity={a}
                onRate={(r) => rateActivity(a.id, r)}
                onEdit={() => {
                  setEditing(a);
                  setModalOpen(true);
                }}
                onDelete={() => removeActivity(a.id)}
              />
            ))
          )}
        </ScrollView>
      )}

      <FAB icon="plus" label="Tambah kegiatan" style={styles.fab} onPress={() => {
          setEditing(null);
          setModalOpen(true);
        }}
      />

      <AddActivityModal
        visible={modalOpen}
        initialDate={selectedKey}
        editing={editing}
        onDismiss={() => setModalOpen(false)}
        onSave={(input) => (editing ? updateActivity(editing.id, input) : addActivity(input))}
      />

      <CalendarModal
        visible={calendarOpen}
        selected={selectedKey}
        markedDates={markedDates}
        onDismiss={() => setCalendarOpen(false)}
        onSelect={setSelectedKey}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  loading: { marginTop: 48 },
  content: { padding: 16, paddingBottom: 104, gap: 12 },
  summary: { gap: 12 },
  summaryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  legend: { flexDirection: 'row', gap: 16 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  sectionTitle: { marginTop: 8 },
  fab: { position: 'absolute', right: 16, bottom: 16 },
});
