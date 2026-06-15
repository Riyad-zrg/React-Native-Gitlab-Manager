import { Redirect } from "expo-router";
import Login from "../src/component/Login";
import { useAuth } from "../src/provider/AuthProvider";
export default function Index() {
  const authContext = useAuth();
  if (authContext.isAuthenticated) {
    return <Redirect href="/projects" />;
  }
  return <Login />;
}
