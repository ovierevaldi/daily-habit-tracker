import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Appbar, Card, Divider, IconButton, Text, useTheme } from 'react-native-paper';
import { useActivities } from '../ActivitiesContext';
import { RatingBar } from '../components/RatingBar';
import { monthRangeLabel, monthTitle, toKey, weeksOfMonth } from '../date';
import { summarize, verdictColors } from '../summary';

export function MonthlyScreen() {
  const theme = useTheme();
  const { activities } = useActivities();
  const now = new Date();
  const [cursor, setCursor] = useState({ year: now.getFullYear(), month: now.getMonth() });

  const isCurrentMonth = cursor.year === now.getFullYear() && cursor.month === now.getMonth();
  const move = (delta: number) =>
    setCursor(({ year, month }) => {
      const d = new Date(year, month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });

  const { monthSummary, weeks } = useMemo(() => {
    const from = toKey(new Date(cursor.year, cursor.month, 1));
    const to = toKey(new Date(cursor.year, cursor.month + 1, 0));
    const inMonth = activities.filter((a) => a.date >= from && a.date <= to);
    return {
      monthSummary: summarize(inMonth),
      weeks: weeksOfMonth(cursor.year, cursor.month).map((w) => {
        const s = toKey(w.start);
        const e = toKey(w.end);
        return { ...w, summary: summarize(inMonth.filter((a) => a.date >= s && a.date <= e)) };
      }),
    };
  }, [activities, cursor]);

  const vColors = monthSummary.verdict ? verdictColors[monthSummary.verdict] : null;

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.Content title="Ringkasan bulanan" />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.switcher}>
          <IconButton icon="chevron-left" accessibilityLabel="Bulan sebelumnya" onPress={() => move(-1)} />
          <View style={styles.switcherText}>
            <Text variant="titleMedium">{monthTitle(cursor.year, cursor.month)}</Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {monthRangeLabel(cursor.year, cursor.month)}
            </Text>
          </View>
          <IconButton
            icon="chevron-right"
            accessibilityLabel="Bulan berikutnya"
            disabled={isCurrentMonth}
            onPress={() => move(1)}
          />
        </View>

        <Card mode="contained" style={{ backgroundColor: vColors?.bg ?? theme.colors.surfaceVariant }}>
          <Card.Content style={styles.verdict}>
            <Text variant="labelMedium" style={{ color: vColors?.fg, letterSpacing: 0.5 }}>
              KESIMPULAN BULAN INI
            </Text>
            {monthSummary.verdict ? (
              <View style={styles.verdictRow}>
                <Text variant="displaySmall" style={{ color: vColors?.fg }}>
                  {monthSummary.percent.baik}%
                </Text>
                <Text variant="titleLarge" style={{ color: vColors?.fg, fontWeight: '500' }}>
                  {monthSummary.verdict}
                </Text>
              </View>
            ) : (
              <Text variant="titleMedium">Belum ada kegiatan yang dinilai</Text>
            )}
          </Card.Content>
        </Card>

        <Text variant="titleSmall" style={[styles.sectionTitle, { color: theme.colors.onSurfaceVariant }]}>
          Per minggu
        </Text>

        <Card mode="outlined" style={styles.weeksCard}>
          {weeks.map((w, i) => {
            const c = w.summary.verdict ? verdictColors[w.summary.verdict] : null;
            return (
              <View key={w.index}>
                {i > 0 && <Divider />}
                <View style={styles.week}>
                  <View style={styles.weekHeader}>
                    <View>
                      <Text variant="titleSmall">Minggu {w.index}</Text>
                      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                        {w.label}
                      </Text>
                    </View>
                    {w.summary.verdict && c ? (
                      <View style={[styles.badge, { backgroundColor: c.bg }]}>
                        <Text variant="labelMedium" style={{ color: c.fg }}>
                          {w.summary.verdict}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                  {w.summary.rated > 0 ? (
                    <>
                      <RatingBar percent={w.summary.percent} />
                      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                        Baik {w.summary.percent.baik}% · Netral {w.summary.percent.netral}% · Buruk{' '}
                        {w.summary.percent.buruk}%
                      </Text>
                    </>
                  ) : (
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                      Belum ada kegiatan yang dinilai
                    </Text>
                  )}
                </View>
              </View>
            );
          })}
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 24, gap: 12 },
  switcher: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  switcherText: { alignItems: 'center' },
  verdict: { gap: 8 },
  verdictRow: { flexDirection: 'row', alignItems: 'baseline', gap: 12 },
  sectionTitle: { marginTop: 8 },
  weeksCard: { backgroundColor: '#FFFFFF' },
  week: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  weekHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
});
