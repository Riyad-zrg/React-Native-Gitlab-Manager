import { Stack } from "expo-router";
import { useAuth } from "../../src/provider/AuthProvider";
export default function layout() {
  if (!useAuth.isAuthenticated) {
    return <Redirect href="/" />;
  }

  return <Stack />;
}
