import { StyleSheet, View } from "react-native";
import ProjectItem from "./ProjectItem";
export default function ProjectsList({ projects }) {
  return (
    <View style={styles.container}>
      {projects.map((project, id) => (
        <ProjectItem key={id} project={project} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    gap: "10",
  },
});
