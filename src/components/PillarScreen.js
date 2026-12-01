import React from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PILLARS } from '../data/habits';
import { useHabits } from '../store/HabitContext';
import { toKey, prettyToday } from '../utils/dates';
import HabitRow from './HabitRow';
import AddHabitFab from './AddHabitFab';

export default function PillarScreen({ pillar }) {
  const { habits, levelOf, cycle, dayScore } = useHabits();
  const p = PILLARS[pillar];
  const today = toKey(new Date());
  const list = habits.filter((h) => h.pillar === pillar);
  const pct = Math.round(dayScore(today, list) * 100);

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 110 }}>
        <Text style={[s.h1, { color: p.color }]}>{p.label}</Text>
        <Text style={s.date}>{p.sub} · {prettyToday()}</Text>
        <Text style={s.pct}>{pct}% today</Text>
        {list.length === 0 && <Text style={s.hint}>No habits here yet. Tap + to add one.</Text>}
        {list.map((h) => (
          <HabitRow key={h.id} habit={h} level={levelOf(today, h.id)} onPress={() => cycle(today, h.id)} />
        ))}
        <Text style={s.hint}>Tap once = minimum, twice = full, three times = reset.</Text>
      </ScrollView>
      <AddHabitFab defaultPillar={pillar} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0d0d1a' },
  h1: { fontSize: 32, fontWeight: '800' },
  date: { color: '#9a9ab5', marginTop: 2 },
  pct: { color: '#fff', fontSize: 18, fontWeight: '700', marginVertical: 16 },
  hint: { color: '#6b6b88', fontSize: 12, textAlign: 'center', marginTop: 8 },
});
