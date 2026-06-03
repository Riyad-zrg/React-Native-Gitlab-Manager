import { createContext, useContext, useEffect, useState } from "react";
import { getUser } from "../services/projects";
import { useAuth } from "./AuthProvider";

const UserContext = createContext(null);

export default function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  useEffect(async () => {
    const user = await getUser();
    setUser(user);
    setIsAuthenticated(useAuth.isAuthenticated());
  }, []);
  return (
    <UserProvider.Provider value={{ user, isAuthenticated }}>
      {children}
    </UserProvider.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
