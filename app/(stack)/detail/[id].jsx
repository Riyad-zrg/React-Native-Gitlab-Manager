import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import ProjectDetails from "../../../src/component/ProjectDetails";
import { useAuth } from "../../../src/provider/AuthProvider";
import { getProjectDetails } from "../../../src/services/projects";

export default function detailId() {
  const [project, setProject] = useState(null);
  const local = useLocalSearchParams();
  const authContext = useAuth();
  useEffect(() => {
    const fetchData = async () => {
      const project = await getProjectDetails({
        accessToken: authContext.accessToken,
        id: local.id,
      });
      setProject(project);
    };
    fetchData();
  }, []);
  if (!project) {
    return (
      <SafeAreaProvider>
        <SafeAreaView
          style={[LoadingStyles.container, LoadingStyles.horizontal]}
        >
          <ActivityIndicator size={"large"} />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return <ProjectDetails project={project} />;
}

const LoadingStyles = StyleSheet.create({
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
