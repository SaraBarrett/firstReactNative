import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { frameworks } from '@/data/frameworks';
import { Pressable } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';

export default function Frameworks() {
  const theme = useTheme();
  const [search, setSearch] = useState('');

  const filteredFrameworks = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return frameworks;
    return frameworks.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}> 
      <Text style={[styles.badge, { color: theme.accent }]}>FRAMEWORK SEARCH</Text>
      <Text style={[styles.title, { color: theme.text }]}>Frameworks</Text>
      <Text style={[styles.subtitle, { color: theme.muted }]}>Search and explore mobile frameworks</Text>

      <View style={[styles.searchBox, { backgroundColor: theme.surface, borderColor: theme.border }]}> 
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search frameworks..."
          placeholderTextColor={theme.textSecondary}
          style={[styles.searchInput, { color: theme.text }]}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <FlatList
        data={filteredFrameworks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={
          filteredFrameworks.length === 0 ? styles.emptyContainer : styles.list
        }
        renderItem={({ item }) => (
          <Pressable
            style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}
            onPress={() => router.push({ pathname: `/framework/${item.id}` })}
          >
            <View style={styles.cardTop}>
              <Text style={[styles.name, { color: theme.text }]}>{item.name}</Text>
              <Text style={[styles.rating, { color: theme.accent }]}>★ {item.rating}</Text>
            </View>
            <Text style={[styles.description, { color: theme.textSecondary }]}>{item.description}</Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: theme.textSecondary }]}>No frameworks found.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  badge: {
    fontSize: 12,
    letterSpacing: 2,
    fontWeight: '700',
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    marginTop: 6,
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 16,
  },
  searchBox: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  searchInput: {
    paddingVertical: 12,
    fontSize: 16,
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
  },
  rating: {
    fontWeight: '700',
  },
  description: {
    lineHeight: 20,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
  },
});