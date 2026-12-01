import React, { useState } from 'react';
import { ScrollView, Text, View, Pressable, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { PILLARS } from '../src/data/habits';
import { useHabits } from '../src/store/HabitContext';
import HabitFormModal from '../src/components/HabitFormModal';
import AddHabitFab from '../src/components/AddHabitFab';

export default function Settings() {
  const { habits, updateHabit, deleteHabit, resetHabits } = useHabits();
  const [editing, setEditing] = useState(null);

  const confirmDelete = (h) =>
    Alert.alert('Delete habit?', `"${h.title}" will be removed from your tracker.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteHabit(h.id) },
    ]);

  const confirmReset = () =>
    Alert.alert('Reset habits?', 'This restores the original habit list and removes your custom ones. Your ticked history stays.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: resetHabits },
    ]);

  return (
    <SafeAreaView style={s.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 110 }}>
        <Text style={s.intro}>Tap a habit to edit it. Tap the bin to delete it.</Text>

        {Object.entries(PILLARS).map(([key, p]) => {
          const list = habits.filter((h) => h.pillar === key);
          return (
            <View key={key} style={{ marginBottom: 18 }}>
              <View style={s.sec}>
                <Ionicons name={p.icon} size={18} color={p.color} />
                <Text style={[s.secT, { color: p.color }]}>{p.label} · {p.sub}</Text>
              </View>
              {list.length === 0 && <Text style={s.empty}>Nothing here yet</Text>}
              {list.map((h) => (
                <Pressable key={h.id} style={s.row} onPress={() => setEditing(h)}>
                  <View style={{ flex: 1 }}>
                    <Text style={s.title}>{h.title}</Text>
                    <Text style={s.sub}>Min: {h.min}  ·  Ideal: {h.full}</Text>
                  </View>
                  <Pressable hitSlop={10} onPress={() => confirmDelete(h)}>
                    <Ionicons name="trash-outline" size={22} color="#ef4444" />
                  </Pressable>
                </Pressable>
              ))}
            </View>
          );
        })}

        <Pressable style={s.reset} onPress={confirmReset}>
          <Text style={s.resetT}>Reset to default habits</Text>
        </Pressable>
        <Text style={s.note}>Note: adding or deleting habits changes how past days are scored.</Text>
      </ScrollView>

      <AddHabitFab />
      <HabitFormModal
        visible={!!editing}
        initial={editing}
        onClose={() => setEditing(null)}
        onSave={(patch) => { updateHabit(editing.id, patch); setEditing(null); }}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0d0d1a' },
  intro: { color: '#9a9ab5', marginBottom: 16 },
  sec: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  secT: { fontSize: 16, fontWeight: '800' },
  empty: { color: '#6b6b88', fontSize: 13, marginLeft: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, marginBottom: 8, borderRadius: 14, backgroundColor: '#161625' },
  title: { color: '#fff', fontSize: 16, fontWeight: '600' },
  sub: { color: '#9a9ab5', fontSize: 12, marginTop: 2 },
  reset: { borderWidth: 1, borderColor: '#ef4444', borderRadius: 14, padding: 14, alignItems: 'center', marginTop: 10 },
  resetT: { color: '#ef4444', fontWeight: '700' },
  note: { color: '#6b6b88', fontSize: 12, textAlign: 'center', marginTop: 10 },
});
