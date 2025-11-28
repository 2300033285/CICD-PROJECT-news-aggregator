import React, { useState, useEffect, useMemo } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { mockArticles } from '../data/mockData';
import ArticleGrid from '../components/News/ArticleGrid';

const Home = ({ searchQuery, selectedCategory }) => {
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const filteredArticles = useMemo(() => {
    let filtered = mockArticles;

    // Filter by category
    if (selectedCategory && selectedCategory !== 'All') {
      filtered = filtered.filter(article => article.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(query) ||
        article.description.toLowerCase().includes(query) ||
        article.content.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {selectedCategory === 'All' || !selectedCategory ? 'Latest News' : selectedCategory}
          </h1>
          <p className={`mt-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {searchQuery ? (
              <>Showing results for "{searchQuery}"</>
            ) : (
              <>Stay informed with the latest news and insights</>
            )}
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <ArticleGrid articles={filteredArticles} loading={loading} />

      {/* No results message */}
      {!loading && filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <div className={`text-6xl mb-4 ${isDark ? 'text-slate-600' : 'text-slate-300'}`}>📰</div>
          <h3 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-slate-900'} mb-2`}>
            No articles found
          </h3>
          <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {searchQuery ? (
              <>Try adjusting your search terms or browse different categories</>
            ) : (
              <>No articles available in this category</>
            )}
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;