import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/config';
import { authService } from '../services/authService';
import { getUserProfile, updateUserProfileDoc } from '../services/applicationService';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadProfileAndClaims = useCallback(async (firebaseUser) => {
    if (!firebaseUser) {
      setUserProfile(null);
      setIsAdmin(false);
      return;
    }

    try {
      const [profile, tokenResult] = await Promise.all([
        getUserProfile(firebaseUser.uid).catch((err) => {
          console.error('Error fetching user profile:', err);
          return null;
        }),
        firebaseUser.getIdTokenResult().catch((err) => {
          console.error('Error fetching token claims:', err);
          return null;
        }),
      ]);

      setUserProfile(profile);
      setIsAdmin(Boolean(tokenResult?.claims?.admin === true));
    } catch (error) {
      console.error('Error loading user session metadata:', error);
    }
  }, []);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      await loadProfileAndClaims(firebaseUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [loadProfileAndClaims]);

  const register = async (credentials) => {
    const res = await authService.register(credentials);
    if (res.user) {
      await loadProfileAndClaims(res.user);
    }
    return res;
  };

  const login = async (credentials) => {
    const res = await authService.login(credentials);
    if (res.user) {
      await loadProfileAndClaims(res.user);
    }
    return res;
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    setUserProfile(null);
    setIsAdmin(false);
  };

  const forgotPassword = async (email) => {
    return authService.forgotPassword(email);
  };

  const verifyEmail = async () => {
    return authService.verifyEmail();
  };

  const reloadUser = async () => {
    const updatedUser = await authService.reloadUser();
    if (updatedUser) {
      setUser({ ...updatedUser });
      await loadProfileAndClaims(updatedUser);
    }
    return updatedUser;
  };

  const updateUserProfile = async ({ fullName }) => {
    if (!auth.currentUser) {
      throw new Error('You must be signed in to update your profile.');
    }
    await authService.updateDisplayName(fullName);
    await updateUserProfileDoc(auth.currentUser.uid, { fullName: fullName.trim() });
    await loadProfileAndClaims(auth.currentUser);
    return true;
  };

  const value = {
    user,
    userProfile,
    isAdmin,
    loading,
    isAuthenticated: Boolean(user) && !loading,
    register,
    login,
    logout,
    forgotPassword,
    verifyEmail,
    reloadUser,
    updateUserProfile,
    refreshProfile: () => loadProfileAndClaims(auth.currentUser),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
