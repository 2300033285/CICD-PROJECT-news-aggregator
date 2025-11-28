import React from 'react';
import { Bookmark, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBookmarks } from '../contexts/BookmarkContext';
import { useTheme } from '../contexts/ThemeContext';

const Bookmarks = () => {
  const { bookmarks, removeBookmark } = useBookmarks();
  const { isDark } = useTheme();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  if (bookmarks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className={`text-6xl mb-4 ${isDark ? 'text-slate-600' : 'text-slate-300'}`}>
          <Bookmark className="w-16 h-16 mx-auto" />
        </div>
        <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-4`}>
          No bookmarks yet
        </h1>
        <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} mb-6`}>
          Start bookmarking articles you want to read later
        </p>
        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors"
        >
          Browse Articles
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Saved Articles
        </h1>
        <p className={`mt-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          {bookmarks.length} article{bookmarks.length !== 1 ? 's' : ''} saved for later
        </p>
      </div>

      <div className="space-y-6">
        {bookmarks.map((article) => (
          <article
            key={article.id}
            className={`${isDark ? 'bg-slate-800' : 'bg-white'} rounded-xl shadow-sm border ${isDark ? 'border-slate-700' : 'border-slate-200'} overflow-hidden hover:shadow-md transition-all duration-200`}
          >
            <div className="md:flex">
              <div className="md:w-1/3">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-48 md:h-full object-cover"
                />
              </div>
              
              <div className="md:w-2/3 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                      isDark ? 'bg-orange-500/20 text-orange-400' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {article.category}
                    </span>
                    <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {article.source}
                    </span>
                  </div>
                  
                  <button
                    onClick={() => removeBookmark(article.id)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isDark
                        ? 'text-slate-400 hover:text-red-400 hover:bg-slate-700'
                        : 'text-slate-400 hover:text-red-500 hover:bg-slate-100'
                    }`}
                    title="Remove bookmark"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <Link to={`/article/${article.id}`}>
                  <h2 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-slate-900'} mb-2 hover:text-orange-500 transition-colors line-clamp-2`}>
                    {article.title}
                  </h2>
                </Link>
                
                <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'} mb-4 line-clamp-2`}>
                  {article.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {formatDate(article.publishedAt)}
                    </span>
                    <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      by {article.author}
                    </span>
                  </div>
                  
                  <Link
                    to={`/article/${article.id}`}
                    className="text-orange-500 hover:text-orange-600 text-sm font-medium transition-colors"
                  >
                    Read article
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Bookmarks;