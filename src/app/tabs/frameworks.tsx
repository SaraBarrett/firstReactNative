import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { frameworks } from '@/data/frameworks';
import { Colors } from '@/constants/theme';

export default function Frameworks() {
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
    <View style={styles.container}>
      <Text style={styles.badge}>FRAMEWORK SEARCH</Text>
      <Text style={styles.title}>Frameworks</Text>
      <Text style={styles.subtitle}>Search and explore mobile frameworks</Text>

      <View style={styles.searchBox}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search frameworks..."
          placeholderTextColor={Colors.dark.textSecondary}
          style={styles.searchInput}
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
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.rating}>★ {item.rating}</Text>
            </View>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No frameworks found.</Text>
        }
      />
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
    marginTop: 6,
  },
  subtitle: {
    color: Colors.dark.muted,
    marginTop: 6,
    marginBottom: 16,
  },
  searchBox: {
    backgroundColor: Colors.dark.surface,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  searchInput: {
    color: Colors.dark.text,
    paddingVertical: 12,
    fontSize: 16,
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: Colors.dark.card,
    borderWidth: 1,
    borderColor: Colors.dark.border,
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
    color: Colors.dark.text,
    fontSize: 18,
    fontWeight: '700',
  },
  rating: {
    color: Colors.dark.accent,
    fontWeight: '700',
  },
  description: {
    color: '#cbd5e1',
    lineHeight: 20,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: Colors.dark.textSecondary,
    textAlign: 'center',
  },
});