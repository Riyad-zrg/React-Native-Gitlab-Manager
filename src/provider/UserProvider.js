import { createContext, useContext, useEffect, useState } from "react";
import { getUser } from "../services/projects";
import { useAuth } from "./AuthProvider";

const UserContext = createContext(null);

export default function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const authContext = useAuth();
  useEffect(() => {
    async function fetchUser() {
      const user = await getUser(authContext.accessToken);
      setUser(user);
      setIsAuthenticated(authContext.isAuthenticated);
    }
    fetchUser();
  }, [authContext.isAuthenticated]);
  return (
    <UserContext.Provider value={{ user, isAuthenticated }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
