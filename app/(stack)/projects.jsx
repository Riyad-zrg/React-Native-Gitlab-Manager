import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Title from "../../src/component/Title";
import { useAuth } from "../../src/provider/AuthProvider";
import { useUser } from "../../src/provider/UserProvider";
import { getProjects } from "../../src/services/projects";
export default function projects() {
  const userContext = useUser();
  const user = userContext.user;
  const authContext = useAuth();
  const [projects, setProjects] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      const projects = await getProjects(authContext.accessToken);
      setProjects(projects);
    };
    fetchProjects();
  }, []);

  if (!projects || !user) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={[styles.container, styles.horizontal]}>
          <ActivityIndicator size={"large"} />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <View>
      <Title></Title>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  horizontal: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
  },
});
