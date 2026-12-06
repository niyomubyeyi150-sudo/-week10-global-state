
import { useCallback, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

import { loggedOut } from "../app/sessionActions";
import AuthContext from "./auth-context.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const dispatch = useDispatch();

  const login = useCallback((name, email) => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail) {
      return {
        success: false,
        message: "Please enter your name and email.",
      };
    }

    setUser({
      name: cleanName,
      email: cleanEmail,
    });

    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);

    // Reset itinerary and booking state.
    dispatch(loggedOut());
  }, [dispatch]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
