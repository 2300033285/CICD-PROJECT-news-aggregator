import React from 'react';
import { Moon, Sun, Bell, Shield, HelpCircle, LogOut } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const settingSections = [
    {
      title: 'Appearance',
      items: [
        {
          icon: isDark ? Sun : Moon,
          title: 'Theme',
          description: isDark ? 'Switch to light mode' : 'Switch to dark mode',
          action: (
            <button
              onClick={toggleTheme}
              className={`w-12 h-6 rounded-full p-1 transition-colors ${
                isDark ? 'bg-orange-500' : 'bg-slate-300'
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                isDark ? 'translate-x-6' : 'translate-x-0'
              }`} />
            </button>
          ),
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: Bell,
          title: 'Push Notifications',
          description: 'Receive notifications for breaking news',
          action: (
            <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
              user?.preferences.notifications.push ? 'bg-orange-500' : isDark ? 'bg-slate-600' : 'bg-slate-300'
            }`}>
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                user?.preferences.notifications.push ? 'translate-x-6' : 'translate-x-0'
              }`} />
            </div>
          ),
        },
        {
          icon: Bell,
          title: 'Email Notifications',
          description: 'Daily news digest via email',
          action: (
            <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
              user?.preferences.notifications.email ? 'bg-orange-500' : isDark ? 'bg-slate-600' : 'bg-slate-300'
            }`}>
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                user?.preferences.notifications.email ? 'translate-x-6' : 'translate-x-0'
              }`} />
            </div>
          ),
        },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        {
          icon: Shield,
          title: 'Privacy Settings',
          description: 'Manage your data and privacy preferences',
          action: (
            <button className={`text-sm font-medium ${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'} transition-colors`}>
              Manage
            </button>
          ),
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: HelpCircle,
          title: 'Help & Support',
          description: 'Get help and contact support',
          action: (
            <button className={`text-sm font-medium ${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'} transition-colors`}>
              Contact
            </button>
          ),
        },
      ],
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Settings
        </h1>
        <p className={`mt-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          Manage your account preferences and app settings
        </p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-8">
        {settingSections.map((section) => (
          <div key={section.title}>
            <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'} mb-4`}>
              {section.title}
            </h2>
            <div className={`${isDark ? 'bg-slate-800' : 'bg-white'} rounded-xl shadow-sm border ${isDark ? 'border-slate-700' : 'border-slate-200'} divide-y ${isDark ? 'divide-slate-700' : 'divide-slate-200'}`}>
              {section.items.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="p-6 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-lg ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`}>
                        <Icon className={`w-5 h-5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`} />
                      </div>
                      <div>
                        <h3 className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {item.title}
                        </h3>
                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                    {item.action}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Account Actions */}
        <div>
          <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'} mb-4`}>
            Account
          </h2>
          <div className={`${isDark ? 'bg-slate-800' : 'bg-white'} rounded-xl shadow-sm border ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
            <button
              onClick={handleLogout}
              className={`w-full p-6 flex items-center space-x-4 text-left hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-xl`}
            >
              <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
                <LogOut className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h3 className="font-medium text-red-600 dark:text-red-400">
                  Sign Out
                </h3>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Sign out of your account
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;