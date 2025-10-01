import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface User {
  id: string;
  email: string;
  name: string;
  type: "donor" | "hospital";
  bloodType?: string;
  hospitalName?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, type: "donor" | "hospital") => Promise<void>;
  signup: (email: string, password: string, name: string, type: "donor" | "hospital", additionalData?: any) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem("lifelink-user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string, type: "donor" | "hospital") => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Check if user exists in localStorage
      const users = JSON.parse(localStorage.getItem("lifelink-users") || "[]");
      const existingUser = users.find(
        (u: any) => u.email === email && u.password === password && u.type === type
      );

      if (existingUser) {
        const userData = {
          id: existingUser.id,
          email: existingUser.email,
          name: existingUser.name,
          type: existingUser.type,
          bloodType: existingUser.bloodType,
          hospitalName: existingUser.hospitalName,
        };
        setUser(userData);
        localStorage.setItem("lifelink-user", JSON.stringify(userData));
        toast.success("Welcome back!", {
          description: `Signed in as ${existingUser.name}`,
        });
        
        // Navigate based on user type
        if (type === "donor") {
          navigate("/donor-portal");
        } else {
          navigate("/hospital-portal");
        }
      } else {
        toast.error("Invalid credentials", {
          description: "Please check your email and password",
        });
        throw new Error("Invalid credentials");
      }
    } catch (error) {
      throw error;
    }
  };

  const signup = async (
    email: string,
    password: string,
    name: string,
    type: "donor" | "hospital",
    additionalData?: any
  ) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Check if user already exists
      const users = JSON.parse(localStorage.getItem("lifelink-users") || "[]");
      const existingUser = users.find((u: any) => u.email === email);

      if (existingUser) {
        toast.error("Account already exists", {
          description: "Please sign in instead",
        });
        throw new Error("User already exists");
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        email,
        password,
        name,
        type,
        ...additionalData,
      };

      users.push(newUser);
      localStorage.setItem("lifelink-users", JSON.stringify(users));

      const userData = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        type: newUser.type,
        bloodType: newUser.bloodType,
        hospitalName: newUser.hospitalName,
      };

      setUser(userData);
      localStorage.setItem("lifelink-user", JSON.stringify(userData));

      toast.success("Account created!", {
        description: `Welcome to LifeLink, ${name}`,
      });

      // Navigate based on user type
      if (type === "donor") {
        navigate("/donor-portal");
      } else {
        navigate("/hospital-portal");
      }
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("lifelink-user");
    toast.success("Signed out successfully");
    navigate("/");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
