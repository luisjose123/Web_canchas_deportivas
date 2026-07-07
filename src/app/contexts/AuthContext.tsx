import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string, phone: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string) => {
    // Mock login - en producción esto sería una llamada a Supabase
    if (email && password) {
      const isAdmin = email === "admin@reservacanchas.com";
      setUser({
        id: "1",
        name: isAdmin ? "Administrador" : "Usuario Demo",
        email,
        isAdmin,
      });
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string, phone: string) => {
    // Mock register - en producción esto sería una llamada a Supabase
    if (name && email && password && phone) {
      setUser({
        id: "2",
        name,
        email,
        isAdmin: false,
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
