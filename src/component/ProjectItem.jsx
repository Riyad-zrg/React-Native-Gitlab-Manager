import { StyleSheet, Text, View } from "react-native";
export default function ProjectItem({ project }) {
  console.log(project.name);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{project.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    justifyContent: "center",
    backgroundColor: "#ffd99d",
    paddingVertical: 50,
    paddingHorizontal: 10,
  },
  text: {
    fontWeight: 600,
  },
});
