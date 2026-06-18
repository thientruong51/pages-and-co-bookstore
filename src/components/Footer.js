export function Footer() {
  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <section>
          <a href="/" class="brand brand--footer">
            <span class="brand-mark brand-mark--book" aria-hidden="true"></span>
            <span>Pages & Co.</span>
          </a>
          <p>An independent bookshop for readers who like to take their time. Open since 1998.</p>
          <div class="socials" aria-label="Social links">
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="X">x</a>
            <a href="#" aria-label="Facebook">f</a>
          </div>
        </section>
        <section>
          <h3>Shop</h3>
          <a href="/products.html?sort=newest">New arrivals</a>
          <a href="/products.html?sort=rating">Bestsellers</a>
          <a href="/products.html?genre=Fiction">Fiction</a>
          <a href="/products.html?genre=Children">Children</a>
        </section>
        <section>
          <h3>About</h3>
          <a href="#">Our story</a>
          <a href="#">Events</a>
          <a href="#">Visit the shop</a>
          <a href="#">Journal</a>
        </section>
        <section>
          <h3>Help</h3>
          <a href="#">Shipping</a>
          <a href="#">Returns</a>
          <a href="#">FAQ</a>
          <a href="#">Contact</a>
        </section>
        <section>
          <h3>The Reading Room</h3>
          <p>One handpicked recommendation in your inbox each week.</p>
          <form class="footer-form">
            <input type="email" placeholder="Email address" aria-label="Email address" />
            <button type="submit">Join</button>
          </form>
        </section>
      </div>
      <div class="container footer-bottom">
        <span>© 2026 Pages & Co.</span>
        <span>Free shipping on orders over $35</span>
      </div>
      <strong class="footer-ghost">READ MORE</strong>
    </footer>
  `;
}
