export const PILLARS = {
  mind: { label: 'Mind', sub: 'Mental', icon: 'bulb', color: '#8b5cf6' },
  body: { label: 'Body', sub: 'Physical', icon: 'barbell', color: '#22c55e' },
  soul: { label: 'Soul', sub: 'Social', icon: 'heart', color: '#f59e0b' },
};

// full = the ideal version, min = the "at least" version. Edit freely!
export const HABITS = [
  { id: 'steps', pillar: 'body', title: 'Steps', full: '10k steps', min: '8k steps' },
  { id: 'workout', pillar: 'body', title: 'Workout / Yoga', full: 'Full workout', min: 'Yoga routine' },
  { id: 'water', pillar: 'body', title: 'Water', full: '2 litres', min: '1 litre' },
  { id: 'eating', pillar: 'body', title: 'Eating window', full: 'IF 12pm to 9pm', min: 'Stop eating at 9pm' },
  { id: 'food', pillar: 'body', title: 'No processed foods', full: 'None at all', min: 'Only one slip' },
  { id: 'room', pillar: 'mind', title: 'Clean space', full: 'Room + bed', min: 'Just the bed' },
  { id: 'shower', pillar: 'mind', title: 'Shower ~8pm', full: 'Shower + routine', min: 'Quick shower' },
  { id: 'read', pillar: 'mind', title: 'Read / Learn', full: '30 min', min: '10 min' },
  { id: 'connect', pillar: 'soul', title: 'Connect', full: 'Call or meet someone', min: 'Text someone' },
  { id: 'kind', pillar: 'soul', title: 'Kindness', full: 'Do something kind', min: 'Compliment someone' },
];

// Local daily reminders (24h time)
export const REMINDERS = [
  { hour: 9, minute: 0, title: 'Good morning ☀️', body: 'Your Mind Body Soul habits are waiting.' },
  { hour: 12, minute: 0, title: 'Eating window opens 🍽️', body: 'Water + steps check-in too.' },
  { hour: 20, minute: 0, title: 'Shower time 🚿', body: 'Wind down for the night.' },
  { hour: 22, minute: 0, title: 'Log your day 📝', body: 'Tick off what you did before bed.' },
];
