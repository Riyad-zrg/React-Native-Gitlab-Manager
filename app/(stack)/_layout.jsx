import { Stack } from "expo-router";
import { useAuth } from "../../src/provider/AuthProvider";
import UserProvider from "../../src/provider/UserProvider";
export default function layout() {
  if (!useAuth.isAuthenticated) {
    return <Redirect href="/" />;
  }

  return (
    <UserProvider>
      <Stack />
    </UserProvider>
  );
}
