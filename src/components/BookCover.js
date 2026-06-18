export function BookCover(book, size = "card") {
  const isCritical = size === "hero" || size === "large" || size === "thumb" || size === "card";
  const loading = isCritical ? "eager" : "lazy";
  const fetchPriority = size === "hero" || size === "large" ? "high" : "auto";

  return `
    <div class="book-cover book-cover--${size}" style="--cover-color: ${book.coverColor || "#315c48"}">
      <img src="${book.coverImage}" alt="${book.title} book cover" loading="${loading}" fetchpriority="${fetchPriority}" decoding="async" onerror="this.hidden = true" />
      <div class="cover-fallback">
        <strong>${book.title}</strong>
        <span>${book.author}</span>
      </div>
    </div>
  `;
}
