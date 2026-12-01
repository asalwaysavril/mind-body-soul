import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Bar per day of the month. Height = % of habits done (minimum counts half).
export default function ConsistencyChart({ keys, dayScore, todayKey }) {
  return (
    <View>
      <View style={s.chart}>
        {keys.map((k) => {
          const v = dayScore(k);
          const future = k > todayKey;
          return (
            <View key={k} style={s.col}>
              <View style={[s.bar, { height: Math.max(3, v * 100), backgroundColor: future ? '#222238' : v >= 0.8 ? '#22c55e' : v >= 0.5 ? '#f59e0b' : '#ef4444', opacity: k === todayKey ? 1 : 0.85 }]} />
            </View>
          );
        })}
      </View>
      <View style={s.legend}>
        <Text style={s.lt}>1</Text>
        <Text style={s.lt}>{keys.length}</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  chart: { flexDirection: 'row', alignItems: 'flex-end', height: 100, gap: 2 },
  col: { flex: 1, justifyContent: 'flex-end' },
  bar: { width: '100%', borderRadius: 3 },
  legend: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  lt: { color: '#6b6b88', fontSize: 11 },
});
