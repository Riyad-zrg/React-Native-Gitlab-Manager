import { useAuthRequest } from "expo-auth-session";
import { createContext, useContext, useEffect, useState } from "react";
import { getAccessToken } from "../services/authentication";

const AuthContext = createContext(null);

export default function AuthProvider({ children, config, discovery }) {
  const [accessToken, setAccessToken] = useState(null);
  const [request, response, promptAsync] = useAuthRequest(config, discovery);

  const login = () => promptAsync();
  const logout = () => setAccessToken(null);
  const isAuthenticated = accessToken !== null;

  useEffect(() => {
    if (response?.type === "success") {
      const { code } = response.params;
      const fetchAccessToken = async () => {
        const accessToken = await getAccessToken({
          authCode: code,
          verifCode: request.codeVerifier,
        });
        setAccessToken(accessToken);
      };
      fetchAccessToken();
    }
  }, [response]);

  return (
    <AuthContext.Provider
      value={{ login, logout, isAuthenticated, accessToken }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
