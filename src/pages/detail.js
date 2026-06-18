import "../styles.css";
import { getBookById, getBooks } from "../booksApi.js";
import { addToCart } from "../cartStore.js";
import { coverMarkup, footer, header, initShell, loadingState, loginModal, marqueeStrip, money, productCard } from "../ui.js";

const app = document.querySelector("#app");
const params = new URLSearchParams(window.location.search);
const id = params.get("id") || "1";
app.innerHTML = loadingState("Loading book details");

const [book, books] = await Promise.all([getBookById(id), getBooks()]);

if (!book) {
  app.innerHTML = `
    ${header("shop")}
    <main class="container not-found">
      <h1>Book not found</h1>
      <a class="primary-button" href="/products.html">Back to all books</a>
    </main>
    ${footer()}
    ${loginModal()}
  `;
  initShell();
} else {
  const related = books.filter((item) => item.genre === book.genre && String(item.id) !== String(book.id)).slice(0, 3);
  const stock = Number(book.stock) || 0;

  app.innerHTML = `
    ${header("shop")}
    <main class="container detail-page">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/products.html">Books</a><span>/</span><span>${book.title}</span></nav>

      <section class="book-detail">
        <div class="detail-cover-wrap">
          <span class="vertical-title">FEATURED</span>
          <div class="hero-orb"></div>
          <div class="breathing">${coverMarkup(book, "large")}</div>
        </div>
        <div class="detail-content">
          <span class="soft-label">${book.genre}</span>
          <h1>${book.title}</h1>
          <p class="byline">by <em>${book.author}</em></p>
          <div class="detail-stats">
            <span class="detail-rating">* ${Number(book.rating).toFixed(1)}</span>
            <span>${book.pages} pages</span>
            <span>${book.published}</span>
            <span>${stock} in stock</span>
          </div>
          <div class="detail-price">
            <strong>${money(book.price)}</strong>
            ${book.oldPrice ? `<span>${money(book.oldPrice)}</span>` : ""}
          </div>
          <p class="detail-description">${book.description}</p>
          <div class="detail-actions">
            <button class="primary-button add-to-bag" type="button" ${stock ? "" : "disabled"}>${stock ? `Add to bag - ${money(book.price)}` : "Out of stock"}</button>
            <button class="secondary-button" type="button" data-sign-in-trigger>Wishlist</button>
          </div>
          <p class="stock-message" data-stock-message></p>
          <dl class="spec-grid">
            <div><dt>Format</dt><dd>${book.format}</dd></div>
            <div><dt>Pages</dt><dd>${book.pages}</dd></div>
            <div><dt>Published</dt><dd>${book.published}</dd></div>
            <div><dt>Publisher</dt><dd>${book.publisher}</dd></div>
            <div><dt>Language</dt><dd>${book.language}</dd></div>
            <div><dt>ISBN</dt><dd>${book.isbn}</dd></div>
          </dl>
        </div>
      </section>

      ${marqueeStrip("PAGES & CO.")}

      <section class="section-block section-block--last">
        <h2>You may also like</h2>
        <div class="book-grid book-grid--small">${related.map(productCard).join("")}</div>
      </section>
    </main>
    ${footer()}
    ${loginModal()}
  `;

  initShell();

  document.querySelector(".add-to-bag").addEventListener("click", () => {
    const result = addToCart(book, 1);
    const button = document.querySelector(".add-to-bag");
    const message = document.querySelector("[data-stock-message]");

    if (!result.ok) {
      button.textContent = `Only ${result.stock} in stock`;
      message.textContent = "You already have the maximum available quantity in your bag.";
      return;
    }

    button.textContent = "Added to bag";
    message.textContent = `${stock} copies available.`;
    setTimeout(() => {
      button.textContent = `Add to bag - ${money(book.price)}`;
    }, 1200);
  });
}
