import { Text, View } from "react-native";
import { useUser } from "../../src/provider/UserProvider";
export default function projects() {
  const userContext = useUser();
  const user = userContext.user;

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
