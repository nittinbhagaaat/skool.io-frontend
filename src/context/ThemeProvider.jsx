import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { API_BASE_URL } from '../config';

const DEFAULT_THEME = {
  primaryColor: '#b91c1c',
  primaryLight: '#fef2f2',
  primaryHover: '#991b1b',
  textColor: '#111827',
  textSecondary: '#4b5563',
  backgroundColor: '#f9fafb',
  sidebarColor: '#ffffff',
  accentColor: '#0284c7',
  logoUrl: '',
  customCss: '',
};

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
    const root = document.documentElement;
    const body = document.body;

    const primary = themeObj.primaryColor || DEFAULT_THEME.primaryColor;
    const primaryLight = themeObj.primaryLight || DEFAULT_THEME.primaryLight;
    const primaryHover = themeObj.primaryHover || DEFAULT_THEME.primaryHover;
    const bg = themeObj.backgroundColor || DEFAULT_THEME.backgroundColor;
    const sidebarBg = themeObj.sidebarColor || DEFAULT_THEME.sidebarColor;
    const text = themeObj.textColor || DEFAULT_THEME.textColor;
    const textSec = themeObj.textSecondary || DEFAULT_THEME.textSecondary;

    [root, body].forEach((target) => {
      if (!target) return;
      target.style.setProperty('--color-primary', primary);
      target.style.setProperty('--color-primary-light', primaryLight);
      target.style.setProperty('--color-primary-hover', primaryHover);
      target.style.setProperty('--color-background', bg);
      target.style.setProperty('--color-sidebar', sidebarBg);
      target.style.setProperty('--color-text', text);
      target.style.setProperty('--color-text-secondary', textSec);

      // Tailwind custom variables
      target.style.setProperty('--theme-primary', primary);
      target.style.setProperty('--theme-primary-light', primaryLight);
      target.style.setProperty('--theme-bg', bg);
      target.style.setProperty('--theme-sidebar', sidebarBg);
    });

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
      if (!token) return;

      const response = await axios.get(`${API_BASE_URL}/school/theme`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.success && response.data.data?.theme) {
        const fetchedTheme = response.data.data.theme;
        setTheme(fetchedTheme);
        applyThemeToDOM(fetchedTheme, fetchedTheme.logoUrl);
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
