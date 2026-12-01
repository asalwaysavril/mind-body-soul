import React, { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHabits } from '../store/HabitContext';
import { PILLARS } from '../data/habits';
import HabitFormModal from './HabitFormModal';

// Floating + button. Drop it inside any screen.
export default function AddHabitFab({ defaultPillar = 'body' }) {
  const { addHabit } = useHabits();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable style={[s.fab, { backgroundColor: '#8b5cf6' }]} onPress={() => setOpen(true)}>
        <Ionicons name="add" size={32} color="#fff" />
      </Pressable>
      <HabitFormModal
        visible={open}
        defaultPillar={defaultPillar}
        onClose={() => setOpen(false)}
        onSave={(h) => { addHabit(h); setOpen(false); }}
      />
    </>
  );
}

const s = StyleSheet.create({
  fab: { position: 'absolute', right: 20, bottom: 20, width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', elevation: 6, shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
});
