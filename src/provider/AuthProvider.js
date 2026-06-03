import { useAuthRequest } from "expo-auth-session";
import { createContext, useContext, useEffect, useState } from "react";
import { Button } from "react-native";
import { getAccessToken } from "../services/authentication";

const AuthContext = createContext(null);

export default function AuthProvider({ children, config, discovery }) {
  const [accessToken, setAccessToken] = useState(null);
  const [request, response, promptAsync] = useAuthRequest({
    config,
    discovery,
  });

  const login = () => promptAsync();
  const logout = () => setAccessToken(null);
  const isAuthenticated = accessToken !== null;

  useEffect(() => {
    if (response?.type === "success") {
      const { code } = response.params;
      const accessToken = getAccessToken(code, request.codeVerifier);
      setAccessToken(accessToken);
    }
  }, [response]);

  return (
    <AuthContext value={[login, logout, isAuthenticated]}>
      <Button
        disabled={!request}
        title="Login"
        onPress={() => {
          promptAsync();
        }}
      />
    </AuthContext>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
