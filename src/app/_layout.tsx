import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, Appearance } from 'react-native';
import { useEffect } from 'react';
import { ThemeProvider, useThemeMode } from '@/hooks/use-theme';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <TabsLayout />
    </ThemeProvider>
  );
}

function TabsLayout() {
  const { themeMode, setThemeMode, theme } = useThemeMode();
  const isDark = themeMode === 'dark';

  useEffect(() => {
    if (typeof Appearance.setColorScheme === 'function') {
      Appearance.setColorScheme(themeMode);
    }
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
        sceneContainerStyle: { backgroundColor: theme.background },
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
      <Tabs.Screen name="framework/[id]" options={{ href: null }} />
      <Tabs.Screen name="tabs/frameworks/[id]" options={{ href: null }} />
      <Tabs.Screen name="index" options={{ href: null }} />
    </Tabs>
  );
}