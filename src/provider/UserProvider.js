import { useEffect } from "react";

export default function UserProvider({ children }) {
  useEffect(() => {}, []);
  return <UserProvider.Provider>{children}</UserProvider.Provider>;
}
