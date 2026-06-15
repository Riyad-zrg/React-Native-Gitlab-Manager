import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";
export default function ProjectItem({ project }) {
  const router = useRouter();

  const onPress = () => {
    router.replace(`detail/${project.id}`);
  };
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{project.name}</Text>
      <Button title="Details" onPress={onPress}></Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#ffd99d",
    paddingVertical: 50,
    paddingHorizontal: 10,
  },
  text: {
    fontWeight: 600,
  },
});
