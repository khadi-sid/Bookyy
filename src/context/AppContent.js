import { createContext, useContext, useMemo, useState } from "react";
import { books as initialBooks } from "../data/mockData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [books, setBooks] = useState(initialBooks);
  const [library, setLibrary] = useState([]);

  const login = (email, password) => {
    // Simulation login
    if (email && password) {
      setUser({ id: "1", name: email.split("@")[0], email, avatar: null });
      return true;
    }
    return false;
  };

  const register = (name, email, password) => {
    if (name && email && password) {
      setUser({ id: Date.now().toString(), name, email, avatar: null });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const addBook = (book) => {
    const newBook = {
      ...book,
      id: Date.now().toString(),
      likes: 0,
      reads: 0,
      rating: 0,
      isFeatured: false,
      addedBy: user?.id,
      chapters: book.chapters || [],
    };
    setBooks((prev) => [newBook, ...prev]);
  };

  const addToLibrary = (bookId) => {
    if (!library.includes(bookId)) {
      setLibrary((prev) => [...prev, bookId]);
    }
  };

  const removeFromLibrary = (bookId) => {
    setLibrary((prev) => prev.filter((id) => id !== bookId));
  };

  const isInLibrary = (bookId) => library.includes(bookId);

  const value = useMemo(
    () => ({
      user,
      books,
      library,
      login,
      register,
      logout,
      addBook,
      addToLibrary,
      removeFromLibrary,
      isInLibrary,
    }),
    [user, books, library],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
