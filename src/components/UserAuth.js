import React from 'react';

export default function UserAuth() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [user, setUser] = React.useState(null);

  const login = (email, password) => {
    // Mock login
    setUser({ email });
    setIsLoggedIn(true);
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  const register = (email, password, name) => {
    // Mock registration
    setUser({ email, name });
    setIsLoggedIn(true);
  };

  return {
    isLoggedIn,
    user,
    login,
    logout,
    register
  };
}
