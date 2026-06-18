import { BookCover } from "./BookCover.js";
import { money, truncate } from "../utils/format.js";

function badgeClass(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function ProductCard(book) {
  const badge = book.badge ? `<span class="badge badge--${badgeClass(book.badge)}">${book.badge}</span>` : "";
  const featuredClass = book.isFeatured || book.badge === "Bestseller" ? "book-card--featured" : "";

  return `
    <article class="book-card ${featuredClass}">
      <div class="book-card__stage">
        <div class="card-orb"></div>
        <div class="card-depth"></div>
        <a class="book-card__cover-link" href="/detail.html?id=${book.id}" aria-label="View ${book.title}">
          ${badge}
          ${BookCover(book)}
        </a>
      </div>
      <div class="book-card__body">
        <a href="/detail.html?id=${book.id}" class="book-card__title">${truncate(book.title, 24)}</a>
        <p>${book.author}</p>
        <div class="book-card__meta">
          <span class="price">${money(book.price)}</span>
          ${book.oldPrice ? `<span class="old-price">${money(book.oldPrice)}</span>` : ""}
          <span class="rating">* ${Number(book.rating).toFixed(1)}</span>
        </div>
        <a class="mini-button" href="/detail.html?id=${book.id}">View book</a>
      </div>
    </article>
  `;
}
