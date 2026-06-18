export function Pagination({ currentPage, totalPages }) {
  if (totalPages <= 1) {
    return "";
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return `
    <nav class="pagination" aria-label="Product pagination">
      <button type="button" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>Prev</button>
      <div class="pagination__pages">
        ${pages
          .map(
            (page) => `
              <button class="${page === currentPage ? "is-active" : ""}" type="button" data-page="${page}" aria-label="Go to page ${page}" ${page === currentPage ? "aria-current=\"page\"" : ""}>
                ${page}
              </button>
            `
          )
          .join("")}
      </div>
      <button type="button" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>Next</button>
    </nav>
  `;
}
