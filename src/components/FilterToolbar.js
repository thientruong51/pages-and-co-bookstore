export function FilterToolbar({ genres, selectedGenre, sortBy }) {
  return `
    <section class="catalog-toolbar" aria-label="Book filters">
      <div class="filter-panel">
        <span class="filter-label">Shelves</span>
        <div class="filter-chips">
          ${["All", ...genres]
            .map((genre) => `<button class="${selectedGenre === genre ? "is-active" : ""}" type="button" data-genre="${genre}">${genre}</button>`)
            .join("")}
        </div>
      </div>
      <label class="sort-control">
        <span>Sort by</span>
        <select data-sort>
          <option value="featured" ${sortBy === "featured" ? "selected" : ""}>Featured</option>
          <option value="rating" ${sortBy === "rating" ? "selected" : ""}>Rating</option>
          <option value="newest" ${sortBy === "newest" ? "selected" : ""}>Newest</option>
          <option value="price-low" ${sortBy === "price-low" ? "selected" : ""}>Price: Low to high</option>
          <option value="price-high" ${sortBy === "price-high" ? "selected" : ""}>Price: High to low</option>
        </select>
      </label>
    </section>
  `;
}
