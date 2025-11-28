import React, { createContext, useContext, useState, useEffect } from 'react';

const BookmarkContext = createContext(undefined);

export const useBookmarks = () => {
  const context = useContext(BookmarkContext);
  if (context === undefined) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
};

export const BookmarkProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const savedBookmarks = localStorage.getItem('novafeed_bookmarks');
    if (savedBookmarks) {
      setBookmarks(JSON.parse(savedBookmarks));
    }
  }, []);

  const addBookmark = (article) => {
    const newBookmarks = [...bookmarks, article];
    setBookmarks(newBookmarks);
    localStorage.setItem('novafeed_bookmarks', JSON.stringify(newBookmarks));
  };

  const removeBookmark = (articleId) => {
    const newBookmarks = bookmarks.filter(bookmark => bookmark.id !== articleId);
    setBookmarks(newBookmarks);
    localStorage.setItem('novafeed_bookmarks', JSON.stringify(newBookmarks));
  };

  const isBookmarked = (articleId) => {
    return bookmarks.some(bookmark => bookmark.id === articleId);
  };

  return (
    <BookmarkContext.Provider value={{ bookmarks, addBookmark, removeBookmark, isBookmarked }}>
      {children}
    </BookmarkContext.Provider>
  );
};