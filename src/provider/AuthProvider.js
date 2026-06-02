import { useAuthRequest } from "expo-auth-session";
import { useEffect } from "react";
import { Button } from "react-native";

export default function AuthProvider({ children, config, discovery }) {
  const [request, response, promptAsync] = useAuthRequest({
    config,
    discovery,
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { code } = response.params;
    }
  }, [response]);

  return (
    <Button
      disabled={!request}
      title="Login"
      onPress={() => {
        promptAsync();
      }}
    />
  );
}
