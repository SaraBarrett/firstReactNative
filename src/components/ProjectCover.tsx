import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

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
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.card, borderColor: theme.border }]}> 
      <Text style={[styles.title, { color: theme.text }]}>{projectName}</Text>

      <Text style={[styles.text, { color: theme.textSecondary }]}> 
        <Text style={[styles.label, { color: theme.text }]}>Professor: </Text>
        {professor}
      </Text>

      <Text style={[styles.text, { color: theme.textSecondary }]}> 
        <Text style={[styles.label, { color: theme.text }]}>Students:</Text>
      </Text>

      {students.map((student, index) => (
        <Text key={index} style={[styles.student, { color: theme.muted }]}> 
          {student}
        </Text>
      ))}

      <Text style={[styles.text, { color: theme.textSecondary }]}> 
        <Text style={[styles.label, { color: theme.text }]}>Master’s Program: </Text>
        {masterProgram}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
  },
  label: {
    fontWeight: '700',
  },
  student: {
    fontSize: 15,
    marginLeft: 10,
  },
});