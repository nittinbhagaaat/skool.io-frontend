import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { API_BASE_URL } from '../config';
import { DEFAULT_THEME, resolveServerTheme, syncThemeToDOM } from '../theme';

const ThemeContext = createContext({
  theme: DEFAULT_THEME,
  logoUrl: '',
  updateTheme: async () => {},
  refreshTheme: async () => {},
  loading: false,
});

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(DEFAULT_THEME);
  const [logoUrl, setLogoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const applyThemeToDOM = (themeObj, logoObjUrl = '') => {
    if (!themeObj) return;
    syncThemeToDOM(themeObj);

    // Dynamic custom CSS injection (only active in portals)
    let styleTag = document.getElementById('school-custom-css');
    if (themeObj.customCss) {
      if (!styleTag) {
        styleTag = document.createElement('style');
        styleTag.id = 'school-custom-css';
        document.head.appendChild(styleTag);
      }
      styleTag.innerHTML = themeObj.customCss;
    } else if (styleTag) {
      styleTag.innerHTML = '';
    }

    if (logoObjUrl) {
      setLogoUrl(logoObjUrl);
    } else if (themeObj.logoUrl) {
      setLogoUrl(themeObj.logoUrl);
    }
  };

  const fetchTheme = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        applyThemeToDOM(DEFAULT_THEME);
        return;
      }

      const response = await axios.get(`${API_BASE_URL}/school/theme`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.success && response.data.data?.theme) {
        const resolvedTheme = resolveServerTheme(response.data.data.theme);
        setTheme(resolvedTheme);
        applyThemeToDOM(resolvedTheme, resolvedTheme.logoUrl);
      }
    } catch (error) {
      console.log('Using default school theme:', error.message);
      applyThemeToDOM(DEFAULT_THEME);
    }
  };

  useEffect(() => {
    fetchTheme();

    const handleAuthChange = () => {
      fetchTheme();
    };
    window.addEventListener('auth-state-changed', handleAuthChange);
    return () => window.removeEventListener('auth-state-changed', handleAuthChange);
  }, []);

  // Manage portal class and custom CSS scope based on active route
  useEffect(() => {
    const isPortalRoute =
      location.pathname.startsWith('/school') ||
      location.pathname.startsWith('/teacher') ||
      location.pathname.startsWith('/student');

    if (isPortalRoute) {
      document.body.classList.add('school-portal');
      if (theme) {
        applyThemeToDOM(theme, theme.logoUrl);
      }
    } else {
      document.body.classList.remove('school-portal');
      applyThemeToDOM(DEFAULT_THEME, '');
      const styleTag = document.getElementById('school-custom-css');
      if (styleTag) {
        styleTag.innerHTML = '';
      }
    }
  }, [location.pathname, theme]);

  const updateTheme = async (newThemePayload) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(`${API_BASE_URL}/school/theme`, newThemePayload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.success) {
        const updated = response.data.data;
        setTheme(updated);
        applyThemeToDOM(updated, updated.logoUrl);
        return { success: true, message: response.data.message };
      }
      return { success: false, message: response.data.message };
    } catch (error) {
      console.error('Error updating school theme:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update school theme',
      };
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        logoUrl,
        updateTheme,
        refreshTheme: fetchTheme,
        loading,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
