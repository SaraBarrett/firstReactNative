import { StyleSheet, Text, View } from 'react-native';
import ProjectCover from '@/components/ProjectCover';
import { useTheme } from '@/hooks/use-theme';

export default function Home() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.badge, { color: theme.accent }]}>TECH LEARNING APP</Text>
      <Text style={[styles.title, { color: theme.text }]}>Hello World 👩‍💻🧑‍💻</Text>
      <Text style={[styles.subtitle, { color: theme.textSecondary }]}> 
        Exploring React Native, Expo Router, and frameworks
      </Text>

      <ProjectCover
        projectName="firstReactNative"
        professor="José Moreira"
        students={["Fathia Onifade", "Sara Monteiro"]}
        masterProgram="Master's in Web Engineering and Technologies"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    gap: 12,
  },
  badge: {
    fontSize: 12,
    letterSpacing: 2,
    fontWeight: '700',
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 8,
  },
});