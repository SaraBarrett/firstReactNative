import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { frameworks } from '@/data/frameworks';
import { useTheme } from '@/hooks/use-theme';

export default function FrameworkDetailScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const framework = frameworks.find((item) => item.id === id);

  if (!framework) {
    return (
      <View style={[styles.screen, { backgroundColor: theme.background }]}> 
        <View style={styles.topBar}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={20} color={theme.text} />
          </Pressable>
        </View>
        <View style={styles.container}>
          <Text style={[styles.title, { color: theme.text }]}>Framework not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}> 
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={20} color={theme.text} />
        </Pressable>
      </View>

      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <Text style={[styles.badge, { color: theme.accent }]}>FRAMEWORK DETAILS</Text>
        <Text style={[styles.title, { color: theme.text }]}>{framework.name}</Text>
        <Text style={[styles.rating, { color: theme.accent }]}>★ {framework.rating}</Text>
        <Text style={[styles.description, { color: theme.textSecondary }]}>{framework.description}</Text>

        <Section title="Advantages" items={framework.advantages} theme={theme} />
        <Section title="Disadvantages" items={framework.disadvantages} theme={theme} />
        <Section title="Main Areas of Use" items={framework.useCases} theme={theme} />
      </ScrollView>
    </View>
  );
}

function Section({ title, items, theme }: { title: string; items: string[]; theme: ReturnType<typeof useTheme> }) {
  return (
    <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}> 
      <Text style={[styles.sectionTitle, { color: theme.text }]}>{title}</Text>
      {items.map((item) => (
        <Text key={item} style={[styles.item, { color: theme.textSecondary }]}>• {item}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  badge: {
    fontSize: 12,
    letterSpacing: 2,
    fontWeight: '700',
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    marginTop: 8,
  },
  rating: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginTop: 18,
    marginBottom: 10,
  },
  section: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  item: {
    fontSize: 15,
    lineHeight: 24,
  },
});
