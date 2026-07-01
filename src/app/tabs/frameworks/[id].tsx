import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { frameworks } from '@/data/frameworks';
import { Colors } from '@/constants/theme';

export default function FrameworkDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const framework = frameworks.find((item) => item.id === id);

  if (!framework) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Framework not found</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: framework.name,
          headerShown: true,
          headerBackTitle: 'Back',
        }}
      />

      <ScrollView style={styles.container}>
        <Text style={styles.badge}>FRAMEWORK DETAILS</Text>
        <Text style={styles.title}>{framework.name}</Text>
        <Text style={styles.rating}>★ {framework.rating}</Text>
        <Text style={styles.description}>{framework.description}</Text>

        <Section title="Advantages" items={framework.advantages} />
        <Section title="Disadvantages" items={framework.disadvantages} />
        <Section title="Main Areas of Use" items={framework.useCases} />
      </ScrollView>
    </>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {items.map((item) => (
        <Text key={item} style={styles.item}>• {item}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
    padding: 20,
  },
  badge: {
    color: Colors.dark.accent,
    fontSize: 12,
    letterSpacing: 2,
    fontWeight: '700',
  },
  title: {
    color: Colors.dark.text,
    fontSize: 30,
    fontWeight: '800',
    marginTop: 8,
  },
  rating: {
    color: Colors.dark.accent,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  description: {
    color: Colors.dark.textSecondary,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 18,
    marginBottom: 10,
  },
  section: {
    backgroundColor: Colors.dark.card,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
  },
  sectionTitle: {
    color: Colors.dark.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  item: {
    color: Colors.dark.textSecondary,
    fontSize: 15,
    lineHeight: 24,
  },
});
