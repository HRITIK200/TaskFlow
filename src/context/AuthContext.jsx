import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore the demo session after a page refresh.
  useEffect(() => {
    const savedUser = localStorage.getItem("taskflow-demo-user");

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("taskflow-demo-user");
      }
    }

    setIsLoading(false); 
  }, []);

  // Demo login: real authentication will come from our backend.
  function login(email) {
    const loggedInUser = {
      id: crypto.randomUUID(),
      email,
      name: email.split("@")[0],
    };

    setUser(loggedInUser);

    localStorage.setItem(
      "taskflow-demo-user",
      JSON.stringify(loggedInUser)
    );
  }

  function register(name, email) {
    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
    };

    setUser(newUser);

    localStorage.setItem(
      "taskflow-demo-user",
      JSON.stringify(newUser)
    );
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("taskflow-demo-user");
  }

  const value = {
    user,
    isLoading,
    login,
    register,
    logout,
    isAuthenticated: Boolean(user),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;