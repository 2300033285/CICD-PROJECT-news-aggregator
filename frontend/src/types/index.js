/**
 * @typedef {Object} User
 * @property {string} id - The unique identifier for the user.
 * @property {string} email - The user's email address.
 * @property {string} name - The user's full name.
 * @property {string} [avatar] - Optional URL for the user's avatar image.
 * @property {Object} preferences - User preferences.
 * @property {string[]} preferences.favoriteCategories - Array of favorite news categories.
 * @property {Object} preferences.notifications - Notification settings.
 * @property {boolean} preferences.notifications.email - Enable email notifications.
 * @property {boolean} preferences.notifications.push - Enable push notifications.
 * @property {boolean} preferences.notifications.breaking - Enable breaking news alerts.
 */

/**
 * @typedef {Object} Article
 * @property {string} id - The unique identifier for the article.
 * @property {string} title - The article's title.
 * @property {string} description - A brief description of the article.
 * @property {string} content - The full content of the article.
 * @property {string} imageUrl - URL of the article's featured image.
 * @property {string} source - The news source or publisher.
 * @property {string} author - The article's author.
 * @property {string} publishedAt - ISO date string when the article was published.
 * @property {string} category - The category of the article (e.g., 'Technology').
 * @property {string} url - URL to the original article.
 */

/**
 * @typedef {Object} AuthContextType
 * @property {User|null} user - The currently authenticated user or null if not logged in.
 * @property {(email: string, password: string) => Promise<void>} login - Function to log in a user.
 * @property {(email: string, password: string, name: string) => Promise<void>} signup - Function to sign up a new user.
 * @property {() => void} logout - Function to log out the current user.
 * @property {boolean} isLoading - Indicates if an auth operation is in progress.
 */

/**
 * @typedef {Object} BookmarkContextType
 * @property {Article[]} bookmarks - Array of bookmarked articles.
 * @property {(article: Article) => void} addBookmark - Function to add an article to bookmarks.
 * @property {(articleId: string) => void} removeBookmark - Function to remove a bookmark by ID.
 * @property {(articleId: string) => boolean} isBookmarked - Checks if an article is bookmarked.
 */

/**
 * @typedef {Object} ThemeContextType
 * @property {boolean} isDark - Current theme mode (true for dark, false for light).
 * @property {() => void} toggleTheme - Function to toggle between dark and light modes.
 */