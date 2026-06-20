import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, Appearance, useColorScheme } from 'react-native';
import { useEffect, useState } from 'react';
import { Colors } from '@/constants/theme';
type ThemeMode = 'light' | 'dark';

export default function TabsLayout() {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>(
    systemScheme === 'dark' ? 'dark' : 'light'
  );

  const theme = Colors[themeMode];
  const isDark = themeMode === 'dark';

  useEffect(() => {
    Appearance.setColorScheme(themeMode);
  }, [themeMode]);

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: theme.background },
        headerTintColor: theme.text,
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
        },
        headerRight: () => (
          <Pressable
            onPress={() => setThemeMode(isDark ? 'light' : 'dark')}
            hitSlop={12}
            style={{ marginRight: 14 }}
          >
            <Ionicons
              name={isDark ? 'sunny-outline' : 'moon-outline'}
              size={22}
              color={theme.accent}
            />
          </Pressable>
        ),
      }}
    >
      <Tabs.Screen
        name="tabs/home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="tabs/frameworks"
        options={{
          title: 'Frameworks',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="code-slash-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen name="index" options={{ href: null }} />
    </Tabs>
  );
}