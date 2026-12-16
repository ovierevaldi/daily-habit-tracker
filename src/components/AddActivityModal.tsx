import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { Button, IconButton, List, Modal, Portal, Text, TextInput, useTheme } from 'react-native-paper';
import { addDays, formatShort, fromKey, toKey } from '../date';

interface Props {
  visible: boolean;
  /** Tanggal awal kegiatan baru, 'YYYY-MM-DD' (default hari ini). */
  initialDate?: string;
  /** Isi awal saat mengedit kegiatan yang sudah ada. Kosong = tambah kegiatan baru. */
  editing?: { name: string; date: string; note: string } | null;
  onDismiss: () => void;
  onSave: (input: { name: string; date: string; note: string }) => void;
}

export function AddActivityModal({ visible, initialDate, editing, onDismiss, onSave }: Props) {
  const theme = useTheme();
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(() => toKey(new Date()));
  const [detailOpen, setDetailOpen] = useState(false);

  // Setiap kali modal dibuka: isi dari kegiatan yang diedit, atau kosongkan untuk kegiatan baru
  // (tanggal = tanggal yang dipilih). Detail selalu tertutup.
  useEffect(() => {
    if (visible) {
      setName(editing?.name ?? '');
      setNote(editing?.note ?? '');
      setDate(editing?.date ?? initialDate ?? toKey(new Date()));
      setDetailOpen(false);
    }
  }, [visible, initialDate, editing]);

  const todayKey = toKey(new Date());
  const canSave = name.trim().length > 0;

  const shiftDate = (days: number) => {
    const next = toKey(addDays(fromKey(date), days));
    if (next <= todayKey) setDate(next);
  };

  const save = () => {
    if (!canSave) return;
    onSave({ name, date, note });
    onDismiss();
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[styles.container, { backgroundColor: theme.colors.elevation.level3 }]}
      >
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Text variant="headlineSmall" style={styles.title}>
            {editing ? 'Edit kegiatan' : 'Kegiatan baru'}
          </Text>

          <TextInput
            mode="outlined"
            label="Nama kegiatan"
            value={name}
            onChangeText={setName}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={save}
          />

          <List.Accordion
            title="Detail"
            expanded={detailOpen}
            onPress={() => setDetailOpen((v) => !v)}
            style={styles.accordion}
            titleStyle={styles.accordionTitle}
          >
            <View style={styles.dateRow}>
              <List.Icon icon="calendar-blank-outline" color={theme.colors.onSurfaceVariant} />
              <Text variant="bodyMedium" style={styles.dateText}>
                {formatShort(fromKey(date))}
              </Text>
              <IconButton icon="chevron-left" accessibilityLabel="Hari sebelumnya" onPress={() => shiftDate(-1)} />
              <IconButton
                icon="chevron-right"
                accessibilityLabel="Hari berikutnya"
                disabled={date >= todayKey}
                onPress={() => shiftDate(1)}
              />
            </View>
            <TextInput
              mode="outlined"
              label="Catatan (opsional)"
              value={note}
              onChangeText={setNote}
              multiline
              numberOfLines={3}
            />
          </List.Accordion>

          <View style={styles.actions}>
            <Button onPress={onDismiss}>Batal</Button>
            <Button mode="contained" onPress={save} disabled={!canSave}>
              Simpan
            </Button>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  container: { marginHorizontal: 24, borderRadius: 28, padding: 24 },
  title: { marginBottom: 16 },
  accordion: { backgroundColor: 'transparent', paddingHorizontal: 0, marginTop: 8 },
  accordionTitle: { fontWeight: '500' },
  dateRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  dateText: { flex: 1, marginLeft: 8 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 20 },
});
