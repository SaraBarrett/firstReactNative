import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/theme';

type ProjectCoverProps = {
  projectName: string;
  professor: string;
  students: string[];
  masterProgram: string;
};

export default function ProjectCover({
  projectName,
  professor,
  students,
  masterProgram,
}: ProjectCoverProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{projectName}</Text>

      <Text style={styles.text}>
        <Text style={styles.label}>Professor: </Text>
        {professor}
      </Text>

      <Text style={styles.text}>
        <Text style={styles.label}>Students:</Text>
      </Text>

      {students.map((student, index) => (
        <Text key={index} style={styles.student}>
          {student}
        </Text>
      ))}

      <Text style={styles.text}>
        <Text style={styles.label}>Master’s Program: </Text>
        {masterProgram}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 18,
    backgroundColor: Colors.dark.card,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    gap: 8,
  },
  title: {
    color: Colors.dark.text,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  text: {
    color: '#cbd5e1',
    fontSize: 16,
  },
  label: {
    fontWeight: '700',
    color: Colors.dark.text,
  },
  student: {
    color: Colors.dark.muted,
    fontSize: 15,
    marginLeft: 10,
  },
});