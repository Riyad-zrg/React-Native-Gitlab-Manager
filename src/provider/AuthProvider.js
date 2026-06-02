import { useAuthRequest } from "expo-auth-session";
import { useEffect, useState } from "react";
import { Button } from "react-native";
import { getAccessToken } from "../services/authentication";

export default function AuthProvider({ children, config, discovery }) {
  const [accessToken, setAccessToken] = useState(null);
  const [request, response, promptAsync] = useAuthRequest({
    config,
    discovery,
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { code } = response.params;
      const accessToken = getAccessToken(code, request.codeVerifier);
      setAccessToken(accessToken);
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
