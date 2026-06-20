import { StyleSheet, Text, View } from 'react-native';
import ProjectCover from '@/components/ProjectCover';
import { Colors } from '@/constants/theme';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.badge}>TECH LEARNING APP</Text>
      <Text style={styles.title}>Hello World 👩‍💻🧑‍💻</Text>
      <Text style={styles.subtitle}>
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
    backgroundColor: Colors.dark.background,
    padding: 20,
    justifyContent: 'center',
    gap: 12,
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
  },
  subtitle: {
    color: Colors.dark.textSecondary,
    fontSize: 15,
    marginBottom: 8,
  },
});