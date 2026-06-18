import fallbackBooks from "../data/mockapi-books.json";

const booksUrl = import.meta.env.VITE_MOCKAPI_BOOKS_URL;

export async function getBooks() {
  if (!booksUrl) {
    return fallbackBooks;
  }

  try {
    const response = await fetch(booksUrl);

    if (!response.ok) {
      throw new Error(`Books API failed with ${response.status}`);
    }

    const books = await response.json();
    return Array.isArray(books) && books.length > 0 ? books : fallbackBooks;
  } catch (error) {
    console.warn("Using local fallback book data:", error);
    return fallbackBooks;
  }
}

export async function getBookById(id) {
  const books = await getBooks();
  return books.find((book) => String(book.id) === String(id));
}

export function getGenres(books) {
  return [...new Set(books.map((book) => book.genre))].sort();
}
