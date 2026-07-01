import { useState, createContext } from "react";

const UserContext = createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState("light");

  const login = (email, password, name, role, avatar) => {
    setUser({
      name,
      email,
      role,
      avatar,
    });
  };

  const logout = () => {
    setUser(null);
  };

  const value = { user, setUser, login, logout, theme, setTheme };
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export { UserContext, UserProvider };
