import { StyleSheet, Text, View } from 'react-native';
import ProjectCover from '@/components/ProjectCover';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
     <Text style={styles.title}>React Native Framework Explorer</Text>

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
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    padding: 20,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});