import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PILLARS } from '../data/habits';

export default function HabitRow({ habit, level, onPress }) {
  const color = PILLARS[habit.pillar].color;
  const label = level === 2 ? habit.full : level === 1 ? habit.min : `${habit.full} / ${habit.min}`;
  return (
    <Pressable onPress={onPress} style={[s.row, level > 0 && { borderColor: color }]}>
      <View style={[s.box, { borderColor: color }, level === 2 && { backgroundColor: color }, level === 1 && { backgroundColor: color + '55' }]}>
        {level === 2 && <Ionicons name="checkmark" size={18} color="#fff" />}
        {level === 1 && <Ionicons name="remove" size={18} color="#fff" />}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.title}>{habit.title}</Text>
        <Text style={s.sub}>{label}</Text>
      </View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, marginBottom: 10, borderRadius: 14, backgroundColor: '#161625', borderWidth: 1, borderColor: '#222238' },
  box: { width: 28, height: 28, borderRadius: 8, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  title: { color: '#fff', fontSize: 16, fontWeight: '600' },
  sub: { color: '#9a9ab5', fontSize: 13, marginTop: 2 },
});
