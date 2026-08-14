import React, { useState, useEffect } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { Palette, Check, RefreshCw, Upload, Sparkles, Layout, ShieldCheck, Sun } from 'lucide-react';
import { toast } from 'sonner';

const PRESET_PALETTES = [
  {
    name: 'Classic Crimson (Default)',
    primaryColor: '#b91c1c',
    primaryLight: '#fef2f2',
    primaryHover: '#991b1b',
    backgroundColor: '#f9fafb',
    sidebarColor: '#ffffff',
    textColor: '#111827',
  },
  {
    name: 'Royal Navy',
    primaryColor: '#1d4ed8',
    primaryLight: '#eff6ff',
    primaryHover: '#1e40af',
    backgroundColor: '#f8fafc',
    sidebarColor: '#ffffff',
    textColor: '#0f172a',
  },
  {
    name: 'Emerald Forest',
    primaryColor: '#15803d',
    primaryLight: '#f0fdf4',
    primaryHover: '#166534',
    backgroundColor: '#f7fee7',
    sidebarColor: '#ffffff',
    textColor: '#14532d',
  },
  {
    name: 'Royal Purple',
    primaryColor: '#7e22ce',
    primaryLight: '#faf5ff',
    primaryHover: '#6b21a8',
    backgroundColor: '#fcf5ff',
    sidebarColor: '#ffffff',
    textColor: '#3b0764',
  },
  {
    name: 'Deep Amber',
    primaryColor: '#b45309',
    primaryLight: '#fffbeb',
    primaryHover: '#92400e',
    backgroundColor: '#fffdf5',
    sidebarColor: '#ffffff',
    textColor: '#451a03',
  },
  {
    name: 'Slate Modern',
    primaryColor: '#334155',
    primaryLight: '#f8fafc',
    primaryHover: '#1e293b',
    backgroundColor: '#f1f5f9',
    sidebarColor: '#ffffff',
    textColor: '#0f172a',
  },
];

export const ThemeSettings = () => {
  const { theme, updateTheme, loading } = useTheme();

  const [formData, setFormData] = useState({
    primaryColor: '#b91c1c',
    primaryLight: '#fef2f2',
    primaryHover: '#991b1b',
    textColor: '#111827',
    textSecondary: '#4b5563',
    backgroundColor: '#f9fafb',
    sidebarColor: '#ffffff',
    logoUrl: '',
    customCss: '',
  });

  useEffect(() => {
    if (theme) {
      setFormData({
        primaryColor: theme.primaryColor || '#b91c1c',
        primaryLight: theme.primaryLight || '#fef2f2',
        primaryHover: theme.primaryHover || '#991b1b',
        textColor: theme.textColor || '#111827',
        textSecondary: theme.textSecondary || '#4b5563',
        backgroundColor: theme.backgroundColor || '#f9fafb',
        sidebarColor: theme.sidebarColor || '#ffffff',
        logoUrl: theme.logoUrl || '',
        customCss: theme.customCss || '',
      });
    }
  }, [theme]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const applyPreset = (preset) => {
    setFormData((prev) => ({
      ...prev,
      primaryColor: preset.primaryColor,
      primaryLight: preset.primaryLight,
      primaryHover: preset.primaryHover,
      backgroundColor: preset.backgroundColor,
      sidebarColor: preset.sidebarColor,
      textColor: preset.textColor,
    }));
    toast.success(`Applied ${preset.name} preset!`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await updateTheme(formData);
    if (res.success) {
      toast.success(res.message || 'School theme updated successfully!');
    } else {
      toast.error(res.message || 'Failed to update school theme');
    }
  };

  const handleResetDefault = async () => {
    const defaultPreset = PRESET_PALETTES[0];
    const defaultPayload = {
      ...defaultPreset,
      textSecondary: '#4b5563',
      logoUrl: '',
      customCss: '',
    };
    setFormData(defaultPayload);
    const res = await updateTheme(defaultPayload);
    if (res.success) {
      toast.success('Reset to default school theme!');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Palette className="w-7 h-7 text-red-600" />
            <h1 className="text-2xl font-bold text-gray-900">Custom Branding & Theme Settings</h1>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Customize primary colors, light backgrounds, and custom school logo. Changes apply live to Web & Mobile portals for your school.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetDefault}
          className="flex items-center space-x-2 px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reset to Default</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Settings Form Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Preset Palettes Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 space-y-4">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Quick Theme Presets
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRESET_PALETTES.map((preset) => {
                const isActive = formData.primaryColor === preset.primaryColor;
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`p-4 rounded-xl border text-left flex items-center justify-between transition ${
                      isActive
                        ? 'border-2 border-red-600 bg-red-50/20 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-8 h-8 rounded-full border border-gray-300 shadow-inner flex items-center justify-center"
                        style={{ backgroundColor: preset.primaryColor }}
                      >
                        {isActive && <Check className="w-4 h-4 text-white" />}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{preset.name}</p>
                        <p className="text-xs text-gray-500">{preset.primaryColor}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Customization Controls */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 space-y-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Layout className="w-5 h-5 text-blue-600" />
              Custom Color Palette & Logo
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Primary Color */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Primary Color</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) => handleChange('primaryColor', e.target.value)}
                    className="w-12 h-12 rounded-xl border border-gray-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.primaryColor}
                    onChange={(e) => handleChange('primaryColor', e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-red-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Primary Light Accent */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Primary Light Accent</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={formData.primaryLight}
                    onChange={(e) => handleChange('primaryLight', e.target.value)}
                    className="w-12 h-12 rounded-xl border border-gray-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.primaryLight}
                    onChange={(e) => handleChange('primaryLight', e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-red-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Background Color */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Portal Background</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={formData.backgroundColor}
                    onChange={(e) => handleChange('backgroundColor', e.target.value)}
                    className="w-12 h-12 rounded-xl border border-gray-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.backgroundColor}
                    onChange={(e) => handleChange('backgroundColor', e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-red-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Sidebar Background */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Sidebar Background</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={formData.sidebarColor}
                    onChange={(e) => handleChange('sidebarColor', e.target.value)}
                    className="w-12 h-12 rounded-xl border border-gray-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.sidebarColor}
                    onChange={(e) => handleChange('sidebarColor', e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-red-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Logo URL Input */}
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-2">School Logo Image URL</label>
              <input
                type="text"
                placeholder="https://example.com/school-logo.png"
                value={formData.logoUrl}
                onChange={(e) => handleChange('logoUrl', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
              <p className="text-xs text-gray-500 mt-1">Leave empty to use the default school icon.</p>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 text-white font-bold rounded-xl shadow-lg transition"
                style={{ backgroundColor: formData.primaryColor }}
              >
                {loading ? 'Saving Changes...' : 'Save Theme & Branding'}
              </button>
            </div>
          </form>
        </div>

        {/* Live Preview Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 space-y-4">
            <h3 className="text-md font-bold text-gray-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-600" />
              Live Portal Preview
            </h3>

            {/* Mock Dashboard Widget */}
            <div
              className="p-4 rounded-xl border border-gray-200 space-y-4 shadow-inner"
              style={{ backgroundColor: formData.backgroundColor }}
            >
              {/* Mock Sidebar Header */}
              <div
                className="p-3 rounded-lg border flex items-center justify-between shadow-sm"
                style={{ backgroundColor: formData.sidebarColor }}
              >
                <div className="flex items-center space-x-2">
                  {formData.logoUrl ? (
                    <img src={formData.logoUrl} alt="Logo" className="w-6 h-6 object-contain rounded" />
                  ) : (
                    <div
                      className="w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold"
                      style={{ backgroundColor: formData.primaryColor }}
                    >
                      S
                    </div>
                  )}
                  <span className="text-xs font-bold" style={{ color: formData.textColor }}>
                    School Portal
                  </span>
                </div>
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: formData.primaryLight, color: formData.primaryColor }}
                >
                  Active
                </span>
              </div>

              {/* Mock Main Banner */}
              <div
                className="p-4 rounded-xl text-white space-y-2 shadow"
                style={{ backgroundColor: formData.primaryColor }}
              >
                <p className="text-xs font-bold uppercase opacity-80">Welcome Back</p>
                <p className="text-base font-extrabold">Portal Dashboard 👋</p>
                <button
                  type="button"
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-gray-900 shadow-sm"
                >
                  View Attendance
                </button>
              </div>

              {/* Mock Button & Badge */}
              <div className="flex items-center justify-between">
                <span
                  className="px-3 py-1 text-xs font-semibold rounded-lg"
                  style={{ backgroundColor: formData.primaryLight, color: formData.primaryColor }}
                >
                  Primary Badge
                </span>

                <button
                  type="button"
                  className="px-4 py-2 text-xs font-bold text-white rounded-lg shadow"
                  style={{ backgroundColor: formData.primaryColor }}
                >
                  Action Button
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeSettings;
