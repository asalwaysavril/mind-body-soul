import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { HABITS } from '../data/habits';

const KEY = 'mbs_checks_v1';
const SCORE = [0, 0.5, 1]; // none, minimum, full
const Ctx = createContext(null);

export function HabitProvider({ children }) {
  const [checks, setChecks] = useState({}); // { '2026-12-01': { steps: 2, water: 1 } }
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => v && setChecks(JSON.parse(v)))
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(checks));
  }, [checks, ready]);

  // tap cycles: not done -> minimum -> full -> not done
  const cycle = useCallback((date, id) => {
    setChecks((prev) => {
      const next = ((prev[date]?.[id] ?? 0) + 1) % 3;
      return { ...prev, [date]: { ...prev[date], [id]: next } };
    });
  }, []);

  const levelOf = (date, id) => checks[date]?.[id] ?? 0;

  const dayScore = (date, list = HABITS) =>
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

  return <Ctx.Provider value={{ ready, levelOf, cycle, dayScore, streak }}>{children}</Ctx.Provider>;
}

export const useHabits = () => useContext(Ctx);
