import { Redirect } from "expo-router";
import { StyleSheet } from "react-native";
import Login from "../src/component/Login";
import { useAuth } from "../src/provider/AuthProvider";

export default function Index() {
  const authContext = useAuth();
  if (authContext.isAuthenticated) {
    return <Redirect href="/projects" />;
  }
  return <Login />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
