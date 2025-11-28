import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Bookmark, BookmarkCheck } from 'lucide-react';
import { useBookmarks } from '../../contexts/BookmarkContext';
import { useTheme } from '../../contexts/ThemeContext';

const ArticleCard = ({ article }) => {
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();
  const { isDark } = useTheme();
  const bookmarked = isBookmarked(article.id);

  const handleBookmarkClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (bookmarked) {
      removeBookmark(article.id);
    } else {
      addBookmark(article);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  return (
    <article className={`group ${isDark ? 'bg-slate-800' : 'bg-white'} rounded-xl shadow-sm border ${isDark ? 'border-slate-700' : 'border-slate-200'} overflow-hidden hover:shadow-md transition-all duration-200`}>
      <Link to={`/article/${article.id}`} className="block">
        <div className="aspect-video overflow-hidden">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </div>
        
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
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
              onClick={handleBookmarkClick}
              className={`p-1.5 rounded-lg transition-colors ${
                bookmarked
                  ? 'text-orange-500 hover:bg-orange-50'
                  : isDark
                  ? 'text-slate-400 hover:text-slate-300 hover:bg-slate-700'
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
              }`}
            >
              {bookmarked ? (
                <BookmarkCheck className="w-4 h-4" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>
          </div>
          
          <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'} mb-2 line-clamp-2 group-hover:text-orange-500 transition-colors`}>
            {article.title}
          </h2>
          
          <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'} mb-4 line-clamp-2`}>
            {article.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
              <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {formatDate(article.publishedAt)}
              </span>
              <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                by {article.author}
              </span>
            </div>
            
            <ExternalLink className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-slate-500'} group-hover:text-orange-500 transition-colors`} />
          </div>
        </div>
      </Link>
    </article>
  );
};

export default ArticleCard;