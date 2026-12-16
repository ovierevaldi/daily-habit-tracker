import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, IconButton, Menu, SegmentedButtons, Text, useTheme } from 'react-native-paper';
import { ratingColors, ratingLabels } from '../theme';
import type { Activity, Rating } from '../types';

interface Props {
  activity: Activity;
  onRate: (rating: Rating) => void;
  onEdit: () => void;
  onDelete: () => void;
}

const RATINGS: Rating[] = ['baik', 'buruk'];

function timeOf(ms: number): string {
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`;
}

export function ActivityCard({ activity, onRate, onEdit, onDelete }: Props) {
  const theme = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Card mode="outlined" style={styles.card}>
      <Card.Content style={styles.content}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text variant="titleMedium">{activity.name}</Text>
            <View style={styles.meta}>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {timeOf(activity.createdAt)}
              </Text>
              {activity.rating === null && (
                <Text variant="bodySmall" style={styles.unrated}>
                  · Belum dinilai
                </Text>
              )}
            </View>
            {activity.note ? (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {activity.note}
              </Text>
            ) : null}
          </View>
          <Menu
            visible={menuOpen}
            onDismiss={() => setMenuOpen(false)}
            anchor={
              <IconButton
                icon="dots-vertical"
                accessibilityLabel="Opsi kegiatan"
                onPress={() => setMenuOpen(true)}
                style={styles.menuButton}
              />
            }
          >
            <Menu.Item
              leadingIcon="pencil-outline"
              title="Edit"
              onPress={() => {
                setMenuOpen(false);
                onEdit();
              }}
            />
            <Menu.Item
              leadingIcon="delete-outline"
              title="Hapus"
              onPress={() => {
                setMenuOpen(false);
                onDelete();
              }}
            />
          </Menu>
        </View>

        <SegmentedButtons
          value={activity.rating ?? ''}
          onValueChange={(v) => onRate(v as Rating)}
          buttons={RATINGS.map((r) => ({
            value: r,
            label: ratingLabels[r],
            showSelectedCheck: true,
            checkedColor: ratingColors[r].onContainer,
            style: activity.rating === r ? { backgroundColor: ratingColors[r].container } : undefined,
          }))}
        />
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF' },
  content: { gap: 12 },
  header: { flexDirection: 'row', alignItems: 'flex-start' },
  headerText: { flex: 1, gap: 4 },
  meta: { flexDirection: 'row', gap: 4 },
  unrated: { color: '#7A4F00', fontWeight: '500' },
  menuButton: { margin: -8 },
});
