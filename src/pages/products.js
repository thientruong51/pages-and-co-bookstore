import "../styles.css";
import { getBooks, getGenres } from "../booksApi.js";
import { filterToolbar, footer, header, initShell, loadingState, loginModal, marqueeStrip, pagination, productCard } from "../ui.js";

const app = document.querySelector("#app");
const params = new URLSearchParams(window.location.search);
app.innerHTML = loadingState("Loading all books");

const books = await getBooks();
const genres = getGenres(books);

let selectedGenre = params.get("genre") || "All";
let searchQuery = params.get("q") || "";
let sortBy = params.get("sort") || "featured";
let currentPage = Number(params.get("page")) || 1;
const pageSize = 10;

function getVisibleBooks() {
  return books
    .filter((book) => selectedGenre === "All" || book.genre === selectedGenre)
    .filter((book) => {
      const value = `${book.title} ${book.author}`.toLowerCase();
      return value.includes(searchQuery.toLowerCase());
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return b.published - a.published;
      return Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating;
    });
}

function render() {
  const visibleBooks = getVisibleBooks();
  const totalPages = Math.max(1, Math.ceil(visibleBooks.length / pageSize));
  currentPage = Math.min(currentPage, totalPages);
  const pagedBooks = visibleBooks.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  app.innerHTML = `
    ${header("shop")}
    <main class="container catalog-page">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Books</span></nav>
      <div class="catalog-title">
        <div>
          <p class="eyebrow">Curated shelves</p>
          <h1>Choose your next obsession</h1>
          <p>${visibleBooks.length} titles in the collection</p>
        </div>
      </div>

      ${filterToolbar({ genres, selectedGenre, sortBy })}

      <section class="catalog-results" aria-live="polite">
        ${visibleBooks.length ? `<div class="book-grid">${pagedBooks.map(productCard).join("")}</div>${pagination({ currentPage, totalPages })}` : `<p class="empty-state">No books found. Try another genre or search.</p>`}
      </section>
    </main>
    ${marqueeStrip("READ MORE")}
    ${footer()}
    ${loginModal()}
  `;

  initShell();

  document.querySelectorAll("[data-genre]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedGenre = button.dataset.genre;
      currentPage = 1;
      render();
    });
  });

  document.querySelector("[data-sort]").addEventListener("change", (event) => {
    sortBy = event.target.value;
    currentPage = 1;
    render();
  });

  document.querySelectorAll("[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextPage = Number(button.dataset.page);
      if (nextPage >= 1 && nextPage <= totalPages) {
        currentPage = nextPage;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });
}

render();
