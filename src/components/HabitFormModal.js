import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PILLARS } from '../data/habits';

// Used for both "add" (initial undefined) and "edit" (initial = habit)
export default function HabitFormModal({ visible, onClose, onSave, initial, defaultPillar = 'body' }) {
  const [pillar, setPillar] = useState(defaultPillar);
  const [title, setTitle] = useState('');
  const [min, setMin] = useState('');
  const [full, setFull] = useState('');

  useEffect(() => {
    if (visible) {
      setPillar(initial?.pillar ?? defaultPillar);
      setTitle(initial?.title ?? '');
      setMin(initial?.min ?? '');
      setFull(initial?.full ?? '');
    }
  }, [visible]);

  const valid = title.trim() && min.trim() && full.trim();
  const color = PILLARS[pillar].color;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={s.wrap}>
        <Pressable style={s.backdrop} onPress={onClose} />
        <View style={s.sheet}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={s.top}>
              <Text style={s.h}>{initial ? 'Edit habit' : 'New habit'}</Text>
              <Pressable onPress={onClose}><Ionicons name="close" size={24} color="#9a9ab5" /></Pressable>
            </View>

            <Text style={s.label}>Which category?</Text>
            <View style={s.chips}>
              {Object.entries(PILLARS).map(([key, p]) => (
                <Pressable key={key} onPress={() => setPillar(key)} style={[s.chip, { borderColor: p.color }, pillar === key && { backgroundColor: p.color }]}>
                  <Ionicons name={p.icon} size={16} color={pillar === key ? '#fff' : p.color} />
                  <Text style={[s.chipT, { color: pillar === key ? '#fff' : p.color }]}>{p.label}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={s.label}>Habit name</Text>
            <TextInput style={s.input} value={title} onChangeText={setTitle} placeholder="e.g. Journalling" placeholderTextColor="#55556f" />

            <Text style={s.label}>Bare minimum (a tough day)</Text>
            <TextInput style={s.input} value={min} onChangeText={setMin} placeholder="e.g. 1 sentence" placeholderTextColor="#55556f" />

            <Text style={s.label}>Ideal version</Text>
            <TextInput style={s.input} value={full} onChangeText={setFull} placeholder="e.g. A full page" placeholderTextColor="#55556f" />

            <Pressable
              disabled={!valid}
              onPress={() => onSave({ pillar, title: title.trim(), min: min.trim(), full: full.trim() })}
              style={[s.save, { backgroundColor: color }, !valid && { opacity: 0.4 }]}
            >
              <Text style={s.saveT}>{initial ? 'Save changes' : 'Add habit'}</Text>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: '#000a' },
  sheet: { backgroundColor: '#161625', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '90%', width: '100%', maxWidth: 600, alignSelf: 'center' },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  h: { color: '#fff', fontSize: 22, fontWeight: '800' },
  label: { color: '#9a9ab5', fontSize: 13, marginTop: 16, marginBottom: 6 },
  chips: { flexDirection: 'row', gap: 8 },
  chip: { flex: 1, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderRadius: 12, paddingVertical: 10 },
  chipT: { fontWeight: '700' },
  input: { backgroundColor: '#0d0d1a', color: '#fff', borderRadius: 12, padding: 14, fontSize: 16, borderWidth: 1, borderColor: '#222238' },
  save: { marginTop: 22, marginBottom: 10, borderRadius: 14, padding: 16, alignItems: 'center' },
  saveT: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
