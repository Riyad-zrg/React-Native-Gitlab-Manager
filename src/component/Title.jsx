import { Button, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../provider/AuthProvider";

export default function Title() {
  const authContext = useAuth();
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Gestionnaire de projets GitLab</Text>
      <Button
        style={styles.button}
        title="Déconnexion"
        onPress={authContext.logout}
        color={"red"}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    backgroundColor: "orange",
  },
  text: {
    color: "white",
    fontWeight: 600,
  },
});
