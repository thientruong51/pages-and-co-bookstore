export function LoginModal() {
  return `
    <div class="modal-backdrop" data-modal hidden>
      <section class="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title">
        <div class="modal-top">
          <span class="brand-mark">P</span>
          <button class="icon-button modal-close" type="button" aria-label="Close sign in dialog">×</button>
        </div>
        <h2 id="login-title">Welcome back</h2>
        <p>Sign in to access your bag, orders and wishlist.</p>
        <form class="login-form">
          <label>Email<input type="email" placeholder="you@example.com" required /></label>
          <label>Password<input type="password" placeholder="••••••••" required /></label>
          <button type="submit">Sign in</button>
        </form>
        <p class="muted">New here? <a href="#">Create an account</a></p>
      </section>
    </div>
  `;
}
