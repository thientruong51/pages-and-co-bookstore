import "../styles.css";
import { getBooks, getGenres } from "../booksApi.js";
import { footer, header, initShell, loadingState, loginModal, marqueeStrip, productCard, productHero } from "../ui.js";

const app = document.querySelector("#app");
app.innerHTML = loadingState("Loading featured books");

const books = await getBooks();
const featured = books.filter((book) => book.isFeatured).slice(0, 5);
const bestsellers = books.filter((book) => book.badge === "Bestseller").slice(0, 4);
const newest = books.filter((book) => book.isNew || book.published >= 2020).slice(0, 4);
const genres = getGenres(books);
const heroBook = featured[0] || books[0];
const spotlightBook = featured[1] || books[1] || heroBook;

app.innerHTML = `
  <main class="home-page">
    <section class="home-hero-frame">
    <div class="hero-wave hero-wave--front" aria-hidden="true">
  <svg viewBox="0 0 400 1200" preserveAspectRatio="none">
    <defs>
      <linearGradient id="heroWaveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8eb69b" stop-opacity="0.24" />
<stop offset="48%" stop-color="#235347" stop-opacity="0.48" />
<stop offset="100%" stop-color="#163832" stop-opacity="0.68" />
      </linearGradient>
    </defs>

 <path
  d="
  M220 0
  C60 350, 320 750, 180 1200
  L400 1200
  L400 0
  Z
  "
/>
  </svg>
</div>
  <video class="hero-bg-video" autoplay muted loop playsinline>
    <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_015952_e1deeb12-8fb7-4071-a42a-60779fc64ab6.mp4" type="video/mp4" />
  </video>

  ${header("home")}
      <div class="hero-shell">
        ${productHero(heroBook, {
          eyebrow: "Where every book tells a story",
          title: "What is your next chapter?",
          ctaLabel: "Explore the book",
          items: featured
        })}
      </div>
    </section>

    <section class="container section-block genre-section">
      <p class="eyebrow">Find your shelf</p>
      <h2>Browse by genre</h2>
      <div class="genre-grid">
        ${genres
          .map(
            (genre, index) => `
              <a class="genre-card genre-card--${index + 1}" href="/products.html?genre=${encodeURIComponent(genre)}">
                <strong>${genre}</strong>
                <span>${books.filter((book) => book.genre === genre).length} titles</span>
              </a>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="section-block featured-section">
      <div class="container section-inner">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Editor's picks</p>
            <h2>Featured this month</h2>
          </div>
          <a href="/products.html?sort=featured">View all -&gt;</a>
        </div>
        <div class="book-grid">${featured.map(productCard).join("")}</div>
      </div>
    </section>

    ${marqueeStrip("PAGES & CO.")}

    <section class="spotlight container">
      ${productHero(spotlightBook, {
        eyebrow: "Unmatched quality",
        title: "A handpicked volume with room to breathe.",
        ctaLabel: "Read details",
        mirrored: true,
        items: featured.slice(1, 5)
      })}
    </section>

    <section class="promo container">
      <div>
        <p class="eyebrow">The reading room</p>
        <h2>Free shipping on every order over $35</h2>
        <p>Plus 15% off your first month and a weekly recommendation picked just for you.</p>
      </div>
      <a class="primary-button" href="/products.html">Join free</a>
    </section>

    <section class="section-block bestsellers-section">
      <div class="container section-inner">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Most loved</p>
            <h2>Bestsellers</h2>
          </div>
          <a href="/products.html?sort=rating">View all -&gt;</a>
        </div>
        <div class="book-grid book-grid--four">${bestsellers.map(productCard).join("")}</div>
      </div>
    </section>

    <section class="section-block arrivals-section section-block--last">
      <div class="container section-inner">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Hot off the press</p>
            <h2>New arrivals</h2>
          </div>
          <a href="/products.html?sort=newest">View all -&gt;</a>
        </div>
        <div class="book-grid book-grid--four">${newest.map(productCard).join("")}</div>
      </div>
    </section>
  </main>
  ${footer()}
  ${loginModal()}
`;

initShell();
