import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const tab = (name, title, icon) => (
  <Tabs.Screen
    name={name}
    options={{ title, tabBarIcon: ({ color, size }) => <Ionicons name={icon} size={size} color={color} /> }}
  />
);

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#12121f', borderTopColor: '#222238' },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#6b6b88',
      }}
    >
      {tab('index', 'Home', 'home')}
      {tab('mind', 'Mind', 'bulb')}
      {tab('body', 'Body', 'barbell')}
      {tab('soul', 'Soul', 'heart')}
    </Tabs>
  );
}
