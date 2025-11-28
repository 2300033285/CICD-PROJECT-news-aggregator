import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, ExternalLink, Bookmark, BookmarkCheck, Share2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useBookmarks } from '../contexts/BookmarkContext';
import { mockArticles } from '../data/mockData';

const ArticleDetail = () => {
  const { id } = useParams();
  const { isDark } = useTheme();
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();

  const article = mockArticles.find(a => a.id === id);

  if (!article) {
    return (
      <div className="text-center py-12">
        <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-4`}>
          Article not found
        </h1>
        <Link
          to="/"
          className="inline-flex items-center text-orange-500 hover:text-orange-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </div>
    );
  }

  const bookmarked = isBookmarked(article.id);

  const handleBookmarkClick = () => {
    if (bookmarked) {
      removeBookmark(article.id);
    } else {
      addBookmark(article);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      // You could show a toast notification here
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <article className="max-w-4xl mx-auto">
      {/* Back button */}
      <div className="mb-6">
        <Link
          to="/"
          className={`inline-flex items-center ${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'} transition-colors`}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to News
        </Link>
      </div>

      {/* Article header */}
      <header className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <span className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${
            isDark ? 'bg-orange-500/20 text-orange-400' : 'bg-orange-100 text-orange-700'
          }`}>
            {article.category}
          </span>
          <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {article.source}
          </span>
        </div>

        <h1 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-4 leading-tight`}>
          {article.title}
        </h1>

        <p className={`text-xl ${isDark ? 'text-slate-300' : 'text-slate-600'} mb-6 leading-relaxed`}>
          {article.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Clock className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
              <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {formatDate(article.publishedAt)}
              </span>
            </div>
            <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              by {article.author}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleBookmarkClick}
              className={`p-2 rounded-lg transition-colors ${
                bookmarked
                  ? 'text-orange-500 bg-orange-50 hover:bg-orange-100'
                  : isDark
                  ? 'text-slate-400 hover:text-slate-300 hover:bg-slate-800'
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
              }`}
            >
              {bookmarked ? (
                <BookmarkCheck className="w-5 h-5" />
              ) : (
                <Bookmark className="w-5 h-5" />
              )}
            </button>

            <button
              onClick={handleShare}
              className={`p-2 rounded-lg transition-colors ${
                isDark
                  ? 'text-slate-400 hover:text-slate-300 hover:bg-slate-800'
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Article image */}
      <div className="mb-8">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-96 object-cover rounded-xl"
        />
      </div>

      {/* Article content */}
      <div className={`prose prose-lg max-w-none ${
        isDark 
          ? 'prose-invert prose-headings:text-white prose-p:text-slate-300 prose-strong:text-white' 
          : 'prose-slate'
      }`}>
        <p className="text-lg leading-relaxed mb-6">
          {article.content}
        </p>

        <p className="text-lg leading-relaxed mb-6">
          This groundbreaking development represents a significant milestone in the field, with experts predicting widespread adoption across various industries. The implications of this advancement extend far beyond immediate applications, potentially reshaping how we approach similar challenges in the future.
        </p>

        <p className="text-lg leading-relaxed mb-6">
          Industry leaders have praised the innovation, citing its potential to drive efficiency and create new opportunities for growth. As implementation begins, stakeholders are closely monitoring the results to understand the full scope of benefits this development may bring.
        </p>

        <p className="text-lg leading-relaxed">
          Looking ahead, researchers and practitioners continue to explore additional applications and refinements that could further enhance the impact of this breakthrough. The collaborative effort behind this achievement demonstrates the power of focused research and development in addressing complex challenges.
        </p>
      </div>

      {/* Source link */}
      <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-orange-500 hover:text-orange-600 transition-colors"
        >
          <ExternalLink className="w-4 h-4 mr-2" />
          Read original article at {article.source}
        </a>
      </div>
    </article>
  );
};

export default ArticleDetail;