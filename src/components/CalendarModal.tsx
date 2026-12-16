import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Button, IconButton, Modal, Portal, Text, useTheme } from 'react-native-paper';
import { fromKey, monthTitle, toKey } from '../date';

interface Props {
  visible: boolean;
  /** Tanggal yang sedang dipilih, 'YYYY-MM-DD'. */
  selected: string;
  /** Tanggal-tanggal yang punya kegiatan, untuk ditandai titik. */
  markedDates: Set<string>;
  onDismiss: () => void;
  onSelect: (dateKey: string) => void;
}

const WEEKDAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export function CalendarModal({ visible, selected, markedDates, onDismiss, onSelect }: Props) {
  const theme = useTheme();
  const todayKey = toKey(new Date());
  const [cursor, setCursor] = useState(() => {
    const d = fromKey(selected);
    return { year: d.getFullYear(), month: d.getMonth() };
  });

  // Saat dibuka, tampilkan bulan dari tanggal yang sedang dipilih.
  useEffect(() => {
    if (visible) {
      const d = fromKey(selected);
      setCursor({ year: d.getFullYear(), month: d.getMonth() });
    }
  }, [visible, selected]);

  const now = new Date();
  const isCurrentMonth = cursor.year === now.getFullYear() && cursor.month === now.getMonth();

  // Grid Senin–Minggu; sel kosong (null) sebelum tanggal 1.
  const cells = useMemo(() => {
    const first = new Date(cursor.year, cursor.month, 1);
    const lead = (first.getDay() + 6) % 7;
    const days = new Date(cursor.year, cursor.month + 1, 0).getDate();
    const list: (string | null)[] = Array(lead).fill(null);
    for (let d = 1; d <= days; d++) list.push(toKey(new Date(cursor.year, cursor.month, d)));
    while (list.length % 7 !== 0) list.push(null);
    return list;
  }, [cursor]);

  const move = (delta: number) =>
    setCursor(({ year, month }) => {
      const d = new Date(year, month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[styles.container, { backgroundColor: theme.colors.elevation.level3 }]}
      >
        <Text variant="labelLarge" style={{ color: theme.colors.onSurfaceVariant }}>
          Pilih tanggal
        </Text>
        <View style={styles.header}>
          <Text variant="titleMedium" style={styles.headerTitle}>
            {monthTitle(cursor.year, cursor.month)}
          </Text>
          <IconButton icon="chevron-left" accessibilityLabel="Bulan sebelumnya" onPress={() => move(-1)} />
          <IconButton
            icon="chevron-right"
            accessibilityLabel="Bulan berikutnya"
            disabled={isCurrentMonth}
            onPress={() => move(1)}
          />
        </View>

        <View style={styles.row}>
          {WEEKDAYS.map((w) => (
            <Text key={w} variant="bodySmall" style={[styles.cell, styles.weekday, { color: theme.colors.onSurfaceVariant }]}>
              {w}
            </Text>
          ))}
        </View>

        <View style={styles.grid}>
          {cells.map((key, i) => {
            if (!key) return <View key={`e${i}`} style={styles.cell} />;
            const isSelected = key === selected;
            const isToday = key === todayKey;
            const isFuture = key > todayKey;
            const hasActivity = markedDates.has(key);
            return (
              <Pressable
                key={key}
                style={styles.cell}
                disabled={isFuture}
                onPress={() => {
                  onSelect(key);
                  onDismiss();
                }}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected, disabled: isFuture }}
                accessibilityLabel={`${fromKey(key).getDate()} ${monthTitle(cursor.year, cursor.month)}${hasActivity ? ', ada kegiatan' : ''}`}
              >
                <View
                  style={[
                    styles.day,
                    isSelected && { backgroundColor: theme.colors.primary },
                    !isSelected && isToday && { borderWidth: 1, borderColor: theme.colors.primary },
                  ]}
                >
                  <Text
                    variant="bodyMedium"
                    style={{
                      color: isSelected
                        ? theme.colors.onPrimary
                        : isFuture
                          ? theme.colors.outlineVariant
                          : isToday
                            ? theme.colors.primary
                            : theme.colors.onSurface,
                    }}
                  >
                    {fromKey(key).getDate()}
                  </Text>
                </View>
                <View style={[styles.dot, { backgroundColor: hasActivity ? theme.colors.primary : 'transparent' }]} />
              </Pressable>
            );
          })}
        </View>

        <View style={styles.actions}>
          <Button
            onPress={() => {
              onSelect(todayKey);
              onDismiss();
            }}
          >
            Hari ini
          </Button>
          <Button onPress={onDismiss}>Tutup</Button>
        </View>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  container: { marginHorizontal: 16, borderRadius: 28, padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  headerTitle: { flex: 1 },
  row: { flexDirection: 'row' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: `${100 / 7}%`, alignItems: 'center', paddingVertical: 2 },
  weekday: { textAlign: 'center', paddingVertical: 6 },
  day: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 5, height: 5, borderRadius: 3, marginTop: 1 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
});
