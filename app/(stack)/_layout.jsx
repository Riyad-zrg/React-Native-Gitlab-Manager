import { Redirect, Stack } from "expo-router";
import { useAuth } from "../../src/provider/AuthProvider";
import UserProvider from "../../src/provider/UserProvider";

export default function layout() {
  const authContext = useAuth();

  if (!authContext.isAuthenticated) {
    return <Redirect href="/" />;
  }

  return (
    <UserProvider>
      <Stack />
    </UserProvider>
  );
}
