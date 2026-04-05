import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import apiClient from "@/lib/apiClient";
import { toast } from "sonner";

interface User {
  id: number;
  email: string;
  fullName: string;
  role: string;
}

// Backend ke RegisterRequest se match karne ke liye interface
interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  classOrYear?: string;
  stream?: string;
  interests?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  // register ko object accept karne ke liye update kiya
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("accessToken");
    if (storedUser && token) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Backend guide ke hisaab se response structure handle kiya
    const res = await apiClient.post("/auth/login", { email, password });
    const { accessToken, refreshToken, ...userData } = res.data.data; // .data.data use kiya kyunki aapka ApiResponse wrapper hai
    
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
    localStorage.setItem("user", JSON.stringify(userData));
    
    setUser(userData);
    toast.success(res.data.message || "Login successful!");
  };

  const register = async (data: RegisterData) => {
    // Ab ye poora object bhejega jisme firstName aur lastName alag honge
    const res = await apiClient.post("/auth/register", data);
    toast.success(res.data.message || "Registration successful!");
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    setUser(null);
    toast.info("You have been signed out.");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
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
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}