import { useCallback, useMemo, useState } from "react";
import ReadingContext from "./ReadingContext";

const STORAGE_KEY = "bookverse_reading_list";

function readReadingList(storageKey) {
  try {
    const savedList = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(savedList) ? savedList : [];
  } catch {
    return [];
  }
}

export function ReadingProvider({ children, currentUser }) {
  const userKey = currentUser?.email || "guest";
  const storageKey = `${STORAGE_KEY}_${userKey}`;

  // App.jsx keys this provider by user email. When the active user changes,
  // React remounts the provider and this initializer loads that user's list.
  const [readingList, setReadingList] = useState(() => readReadingList(storageKey));

  const saveReadingList = useCallback((nextList) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextList));
      setReadingList(nextList);
    } catch (error) {
      console.error("Could not save reading list:", error);
    }
  }, [storageKey]);

  const getReadingItem = useCallback((bookId) =>
    readingList.find((item) => item.bookId === bookId), [readingList]);

  const addToReadingList = useCallback((book) => {
    if (getReadingItem(book.id)) return;

    saveReadingList([
      ...readingList,
      {
        bookId: book.id,
        title: book.title,
        author: book.author,
        coverImage: book.coverImage,
        status: "Want to Read",
        progress: 0,
      },
    ]);
  }, [getReadingItem, readingList, saveReadingList]);

  const updateReadingItem = useCallback((bookId, changes) => {
    saveReadingList(
      readingList.map((item) =>
        item.bookId === bookId ? { ...item, ...changes } : item
      )
    );
  }, [readingList, saveReadingList]);

  const removeFromReadingList = useCallback((bookId) => {
    saveReadingList(readingList.filter((item) => item.bookId !== bookId));
  }, [readingList, saveReadingList]);

  const contextValue = useMemo(() => ({
    readingList,
    getReadingItem,
    addToReadingList,
    updateReadingItem,
    removeFromReadingList,
  }), [readingList, getReadingItem, addToReadingList, updateReadingItem, removeFromReadingList]);

  return (
    <ReadingContext.Provider value={contextValue}>
      {children}
    </ReadingContext.Provider>
  );
}
