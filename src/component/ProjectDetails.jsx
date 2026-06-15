import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";
export default function ProjectDetails({ project }) {
  const router = useRouter();
  console.log(project);
  const onPress = () => {
    router.replace(`/projects`);
  };
  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <Text style={styles.text}>Nom du projet : {project.name}</Text>
        <Text style={styles.text}>Créé le : {project.created_at}</Text>
        <Text style={styles.text}>
          Branche par défaut : {project.default_branch}
        </Text>
      </View>
      <View style={styles.buttonContainer}>
        <Button
          style={styles.button}
          title="Revenir à la liste des projets"
          onPress={onPress}
          backgroundColor={"#646262"}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    justifyContent: "space-between",
    backgroundColor: "#ffd99d",
    paddingVertical: 50,
    paddingHorizontal: 10,
    gap: 10,
    height: "100%",
  },
  infoContainer: {
    gap: 5,
  },
  text: {
    fontWeight: 600,
  },
  buttonContainer: {
    paddingBottom: 15,
  },
});
