import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { HABITS as DEFAULTS } from '../data/habits';

const CHECKS_KEY = 'mbs_checks_v1';
const HABITS_KEY = 'mbs_habits_v1';
const SCORE = [0, 0.5, 1]; // none, minimum, full
const Ctx = createContext(null);

export function HabitProvider({ children }) {
  const [checks, setChecks] = useState({}); // { '2026-12-01': { steps: 2, water: 1 } }
  const [habits, setHabits] = useState(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Promise.all([AsyncStorage.getItem(CHECKS_KEY), AsyncStorage.getItem(HABITS_KEY)])
      .then(([c, h]) => {
        if (c) setChecks(JSON.parse(c));
        if (h) setHabits(JSON.parse(h));
      })
      .finally(() => setReady(true));
  }, []);

  useEffect(() => { if (ready) AsyncStorage.setItem(CHECKS_KEY, JSON.stringify(checks)); }, [checks, ready]);
  useEffect(() => { if (ready) AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits)); }, [habits, ready]);

  // tap cycles: not done -> minimum -> full -> not done
  const cycle = useCallback((date, id) => {
    setChecks((prev) => {
      const next = ((prev[date]?.[id] ?? 0) + 1) % 3;
      return { ...prev, [date]: { ...prev[date], [id]: next } };
    });
  }, []);

  // --- habit editing ---
  const addHabit = (h) => setHabits((p) => [...p, { ...h, id: `h_${Date.now()}` }]);
  const updateHabit = (id, patch) => setHabits((p) => p.map((h) => (h.id === id ? { ...h, ...patch } : h)));
  const deleteHabit = (id) => setHabits((p) => p.filter((h) => h.id !== id));
  const resetHabits = () => setHabits(DEFAULTS);

  const levelOf = (date, id) => checks[date]?.[id] ?? 0;

  const dayScore = (date, list = habits) =>
    list.length ? list.reduce((a, h) => a + SCORE[levelOf(date, h.id)], 0) / list.length : 0;

  // consecutive days (ending today) with at least 50% score
  const streak = (todayKey, keysBackwards) => {
    let n = 0;
    for (const k of keysBackwards) {
      if (dayScore(k) >= 0.5) n++;
      else if (k !== todayKey) break;
    }
    return n;
  };

  return (
    <Ctx.Provider value={{ ready, habits, addHabit, updateHabit, deleteHabit, resetHabits, levelOf, cycle, dayScore, streak }}>
      {children}
    </Ctx.Provider>
  );
}

export const useHabits = () => useContext(Ctx);
