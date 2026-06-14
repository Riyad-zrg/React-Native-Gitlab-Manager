import { useEffect, useState } from "react";
import { Text, View } from "react-native";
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
      console.log(projects);
      setProjects(projects);
    };
    fetchProjects();
  }, []);

  if (!user) {
    return (
      <View>
        <Text>Aucun utilisateur trouvé !</Text>
      </View>
    );
  }

  return (
    <View>
      <Text>Bonjour {user.username} !</Text>
    </View>
  );
}
