import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    isLoggedIn: false,
    role: null,
    profile: {
      name: '',
      email: '',
      sport: '',
      location: '',
      bio: '',
    },
  });

  const login = (userData) => {
    setUser({
      ...user,
      isLoggedIn: true,
      ...userData,
    });
  };

  const logout = () => {
    setUser({
      isLoggedIn: false,
      role: null,
      profile: {
        name: '',
        email: '',
        sport: '',
        location: '',
        bio: '',
      },
    });
  };

  const updateProfile = (profileData) => {
    setUser({
      ...user,
      profile: { ...user.profile, ...profileData },
    });
  };

  return (
    <UserContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </UserContext.Provider>
  );
};
