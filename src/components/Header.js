import { getCartCount } from "../cartStore.js";

export function Header(active = "home") {
  const links = [
    ["home", "Home", "/"],
    ["shop", "Shop All", "/products.html"],
    ["fiction", "Fiction", "/products.html?genre=Fiction"],
    ["mystery", "Mystery", "/products.html?genre=Mystery"],
    ["children", "Children", "/products.html?genre=Children"],
    ["poetry", "Poetry", "/products.html?genre=Poetry"]
  ];

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a href="/" class="brand" aria-label="Pages and Co home">
          <span class="brand-mark brand-mark--book" aria-hidden="true"></span>
          <span>Pages & Co.</span>
        </a>

        <button class="icon-button nav-toggle" type="button" aria-label="Open navigation" aria-expanded="false">☰</button>

        <nav class="main-nav" aria-label="Main navigation">
          ${links.map(([key, label, href]) => `<a class="${active === key ? "is-active" : ""}" href="${href}">${label}</a>`).join("")}
        </nav>

        <div class="header-actions">
          <form class="search-form" action="/products.html" role="search">
            <span class="search-icon" aria-hidden="true"></span>
            <input name="q" type="search" placeholder="Search books..." aria-label="Search books" />
          </form>

          <button class="pill-button sign-in-button" type="button">Sign in</button>
          <a class="bag-button" href="/cart.html">
            <span class="bag-icon" aria-hidden="true"></span>
            <span class="sr-only">Bag</span>
            <strong data-cart-count>${getCartCount()}</strong>
          </a>
        </div>
      </div>
    </header>
  `;
}
