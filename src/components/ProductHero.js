import { BookCover } from "./BookCover.js";
import { money } from "../utils/format.js";

function encodeBook(book) {
  return encodeURIComponent(JSON.stringify(book));
}

export function ProductHero(book, options = {}) {
  const {
    eyebrow = "Featured volume",
    title = "Where every shelf tells a story.",
    ctaLabel = "Add to bag",
    href = `/detail.html?id=${book.id}`,
    mirrored = false,
    items = []
  } = options;
  const heroItems = items.length ? items : [book];

  return `
    <section class="product-hero ${mirrored ? "product-hero--mirrored" : ""}" data-product-hero>
      <div class="product-hero__copy">
        <p class="eyebrow">${eyebrow}</p>
        <h1>${title}</h1>
        <h2 data-hero-book-title>${book.title}</h2>
        <p data-hero-description>${book.description}</p>
        <div class="hero-price-row">
          <span>Best rating</span>
          <strong data-hero-price>${money(book.price)}</strong>
          <em class="hero-rating" data-hero-rating>* ${Number(book.rating).toFixed(1)}</em>
        </div>
        <a class="primary-button" href="${href}" data-hero-link>${ctaLabel}</a>
      </div>
      <div class="product-hero__stage" aria-label="${book.title}" data-hero-stage>
        <span class="vertical-title" data-hero-genre>${book.genre}</span>
        <div class="hero-orb"></div>
        <div class="hero-depth depth-back"></div>
        <div class="hero-depth depth-front"></div>
        <div class="hero-cover breathing" data-hero-cover>${BookCover(book, "hero")}</div>
        <div class="hero-thumbnails" aria-label="Featured books">
          ${heroItems
            .map(
              (item) => `
                <button class="${String(item.id) === String(book.id) ? "is-active" : ""}" type="button" data-hero-option data-hero-id="${item.id}" data-hero-payload="${encodeBook(item)}" aria-label="Show ${item.title}">
                  ${BookCover(item, "thumb")}
                </button>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}
