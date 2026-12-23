import { createContext, useEffect, useState } from "react";
import { firebaseAuth } from "../config/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export const AuthContext = createContext({
  user: null,
  loading: true,
  logout: async () => false,
  isAuthenticated: false,
});

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, (currentUser) => {
        console.log("AuthContext Firebase User:", currentUser);
      setUser(currentUser);
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const logout = async () => {
    try {
      await signOut(firebaseAuth);
      return true;
    } catch (error) {
      console.log("Logout Error:", error.message);
      return false;
    }
  };

  const value = {
    user,
    loading,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
