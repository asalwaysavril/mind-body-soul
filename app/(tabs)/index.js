import React from 'react';
import { ScrollView, Text, View, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { PILLARS } from '../../src/data/habits';
import { useHabits } from '../../src/store/HabitContext';
import { monthKeys, toKey, prettyToday } from '../../src/utils/dates';
import HabitRow from '../../src/components/HabitRow';
import ConsistencyChart from '../../src/components/ConsistencyChart';
import AddHabitFab from '../../src/components/AddHabitFab';

export default function Home() {
  const router = useRouter();
  const { ready, habits, levelOf, cycle, dayScore, streak } = useHabits();
  if (!ready) return null;

  const todayKey = toKey(new Date());
  const keys = monthKeys();
  const monthSoFar = keys.filter((k) => k <= todayKey);
  const monthAvg = Math.round((monthSoFar.reduce((a, k) => a + dayScore(k), 0) / monthSoFar.length) * 100);
  const backwards = [...monthSoFar].reverse();

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 110 }}>
        <View style={s.header}>
          <View>
            <Text style={s.h1}>Mind Body Soul</Text>
            <Text style={s.date}>{prettyToday()}</Text>
          </View>
          <Pressable onPress={() => router.push('/settings')} hitSlop={12} style={s.gear}>
            <Ionicons name="settings-outline" size={26} color="#fff" />
          </Pressable>
        </View>

        <View style={s.stats}>
          <Stat label="Today" value={`${Math.round(dayScore(todayKey) * 100)}%`} />
          <Stat label="Month avg" value={`${monthAvg}%`} />
          <Stat label="Streak" value={`${streak(todayKey, backwards)} 🔥`} />
        </View>

        <View style={s.stats}>
          {Object.entries(PILLARS).map(([key, p]) => (
            <View key={key} style={[s.pill, { borderColor: p.color }]}>
              <Text style={{ color: p.color, fontWeight: '700' }}>{p.label}</Text>
              <Text style={s.pillVal}>{Math.round(dayScore(todayKey, habits.filter((h) => h.pillar === key)) * 100)}%</Text>
            </View>
          ))}
        </View>

        <Text style={s.h2}>Consistency this month</Text>
        <View style={s.card}>
          <ConsistencyChart keys={keys} dayScore={dayScore} todayKey={todayKey} />
        </View>

        <Text style={s.h2}>Today's habits</Text>
        {habits.map((h) => (
          <HabitRow key={h.id} habit={h} level={levelOf(todayKey, h.id)} onPress={() => cycle(todayKey, h.id)} />
        ))}
      </ScrollView>
      <AddHabitFab />
    </SafeAreaView>
  );
}

const Stat = ({ label, value }) => (
  <View style={s.stat}>
    <Text style={s.statVal}>{value}</Text>
    <Text style={s.statLabel}>{label}</Text>
  </View>
);

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0d0d1a' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  gear: { padding: 6 },
  h1: { color: '#fff', fontSize: 30, fontWeight: '800' },
  date: { color: '#9a9ab5' },
  h2: { color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 20, marginBottom: 10 },
  stats: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  stat: { flex: 1, backgroundColor: '#161625', borderRadius: 14, padding: 14, alignItems: 'center' },
  statVal: { color: '#fff', fontSize: 22, fontWeight: '800' },
  statLabel: { color: '#9a9ab5', fontSize: 12, marginTop: 2 },
  pill: { flex: 1, borderWidth: 1, borderRadius: 14, padding: 10, alignItems: 'center' },
  pillVal: { color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 2 },
  card: { backgroundColor: '#161625', borderRadius: 14, padding: 14 },
});
