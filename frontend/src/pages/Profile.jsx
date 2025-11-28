import React, { useState } from 'react';
import { User, Mail, Calendar, Settings, Edit3, Check, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { categories } from '../data/mockData';

const Profile = () => {
  const { user } = useAuth();
  const { isDark } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || '');
  const [selectedCategories, setSelectedCategories] = useState(user?.preferences.favoriteCategories || []);

  if (!user) {
    return (
      <div className="text-center py-12">
        <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-4`}>
          Please log in to view your profile
        </h1>
      </div>
    );
  }

  const handleSave = () => {
    // In a real app, you would update the user data here
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedName(user.name);
    setSelectedCategories(user.preferences.favoriteCategories);
    setIsEditing(false);
  };

  const toggleCategory = (category) => {
    if (category === 'All') return;
    
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const joinDate = new Date('2024-01-01'); // Mock join date

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Profile
        </h1>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
          >
            <Edit3 className="w-4 h-4 mr-2" />
            Edit Profile
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className={`md:col-span-1 ${isDark ? 'bg-slate-800' : 'bg-white'} rounded-xl shadow-sm border ${isDark ? 'border-slate-700' : 'border-slate-200'} p-6`}>
          <div className="text-center">
            <div className="relative inline-block mb-4">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-24 h-24 rounded-full mx-auto"
                />
              ) : (
                <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center mx-auto">
                  <User className="w-12 h-12 text-white" />
                </div>
              )}
            </div>

            {isEditing ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-center ${
                    isDark 
                      ? 'bg-slate-700 border-slate-600 text-white' 
                      : 'bg-white border-slate-300 text-slate-900'
                  } focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500`}
                />
                <div className="flex space-x-2">
                  <button
                    onClick={handleSave}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors flex items-center justify-center"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCancel}
                    className={`flex-1 ${isDark ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-200 hover:bg-slate-300'} py-2 px-3 rounded-lg transition-colors flex items-center justify-center`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-slate-900'} mb-2`}>
                  {user.name}
                </h2>
                <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} mb-4`}>
                  {user.email}
                </p>
              </>
            )}

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-center space-x-2">
                <Mail className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
                <span className={`${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {user.email}
                </span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Calendar className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
                <span className={`${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  Joined {joinDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className={`md:col-span-2 ${isDark ? 'bg-slate-800' : 'bg-white'} rounded-xl shadow-sm border ${isDark ? 'border-slate-700' : 'border-slate-200'} p-6`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Preferences
            </h3>
            {isEditing && (
              <div className="flex space-x-2">
                <button
                  onClick={handleSave}
                  className="bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded-lg transition-colors text-sm flex items-center"
                >
                  <Check className="w-4 h-4 mr-1" />
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className={`${isDark ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-200 hover:bg-slate-300'} py-1 px-3 rounded-lg transition-colors text-sm flex items-center`}
                >
                  <X className="w-4 h-4 mr-1" />
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* Favorite Categories */}
          <div className="mb-8">
            <h4 className={`text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-4`}>
              Favorite Categories
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {categories.filter(cat => cat !== 'All').map((category) => (
                <button
                  key={category}
                  onClick={() => isEditing && toggleCategory(category)}
                  disabled={!isEditing}
                  className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategories.includes(category)
                      ? 'bg-orange-500 text-white'
                      : isDark
                      ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  } ${!isEditing && 'cursor-default'}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Notification Settings */}
          <div>
            <h4 className={`text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-4`}>
              Notification Preferences
            </h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Email Notifications
                  </p>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Receive daily news digest via email
                  </p>
                </div>
                <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                  user.preferences.notifications.email ? 'bg-orange-500' : isDark ? 'bg-slate-600' : 'bg-slate-300'
                }`}>
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    user.preferences.notifications.email ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Breaking News Alerts
                  </p>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Get notified about important breaking news
                  </p>
                </div>
                <div className={`w-12 h-6 rounded-full p-1 transition-colors ${
                  user.preferences.notifications.breaking ? 'bg-orange-500' : isDark ? 'bg-slate-600' : 'bg-slate-300'
                }`}>
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    user.preferences.notifications.breaking ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;