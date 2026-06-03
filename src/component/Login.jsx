import { Button } from "react-native";
import { useAuth } from "../provider/AuthProvider";
export default function Login() {
  const authContext = useAuth();
  return <Button title="Se connecter" onPress={() => authContext.login()} />;
}
