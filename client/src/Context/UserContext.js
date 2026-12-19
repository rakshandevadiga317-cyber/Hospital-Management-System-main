import React, { createContext, useState, useEffect } from "react";

const UserContext = createContext({});

const UserContextProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem("currentUser");
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    try {
      const token = localStorage.getItem("token");
      const stored = localStorage.getItem("currentUser");
      if (token && stored) {
        const u = JSON.parse(stored);
        return u?.userType || false;
      }
      return false;
    } catch {
      return false;
    }
  });

  const signOutUser = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("user");
    setCurrentUser({});
    setIsLoggedIn(false);
  };

  const signInUser = (user, token) => {
    if (token) localStorage.setItem("token", token);
    if (user) localStorage.setItem("currentUser", JSON.stringify(user));
    setCurrentUser(user || {});
    setIsLoggedIn(user?.userType || true);
  };

  return (
    <UserContext.Provider
      value={{
        currentUser,
        isLoggedIn,
        setCurrentUser,
        setIsLoggedIn,
        signInUser,
        signOutUser
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserContextProvider };