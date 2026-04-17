import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for saved user in localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const register = (userData) => {
    // Get existing users
    const existingUsers = JSON.parse(localStorage.getItem('app_users') || '[]');
    
    // Check if username already exists
    if (existingUsers.find(u => u.username === userData.username)) {
      throw new Error('Username already exists');
    }
    
    // Create new user
    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      username: userData.username,
      password: userData.password
    };
    
    existingUsers.push(newUser);
    localStorage.setItem('app_users', JSON.stringify(existingUsers));
    
    // Initialize empty events for this user
    localStorage.setItem(`events_${userData.username}`, JSON.stringify([]));
    
    return newUser;
  };

  const login = (username, password) => {
    const users = JSON.parse(localStorage.getItem('app_users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);
    
    if (!user) {
      throw new Error('Invalid username or password');
    }
    
    const { password: _, ...userWithoutPassword } = user;
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
    setCurrentUser(userWithoutPassword);
    return userWithoutPassword;
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    register,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};