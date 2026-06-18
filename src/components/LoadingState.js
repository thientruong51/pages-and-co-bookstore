export function LoadingState(message = "Loading the shelves") {
  return `
    <main class="loading-state" aria-live="polite" aria-busy="true">
      <div class="loading-state__mark">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <p>${message}</p>
    </main>
  `;
}
