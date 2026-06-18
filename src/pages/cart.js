import "../styles.css";
import { getCart, getCartTotal, removeFromCart, updateQuantity } from "../cartStore.js";
import { footer, header, initShell, loginModal, money } from "../ui.js";

const app = document.querySelector("#app");

function render() {
  const cart = getCart();
  const total = getCartTotal();

  app.innerHTML = `
    ${header("shop")}
    <main class="container cart-page">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Bag</span></nav>
      <h1>Your bag</h1>
      <div class="cart-layout">
        <section class="cart-items" aria-label="Bag items">
          ${
            cart.length
              ? cart
                  .map(
                    (item) => `
                      <article class="cart-item">
                        <div class="cart-thumb" style="--cover-color: ${item.coverColor}">
                          <img src="${item.coverImage}" alt="${item.title} cover" loading="lazy" />
                        </div>
                        <div>
                          <h2>${item.title}</h2>
                          <p>${item.author}</p>
                          <small class="cart-stock">${item.stock ? `${item.stock} in stock` : "Stock unavailable"}</small>
                          <button type="button" data-remove="${item.id}">Remove</button>
                        </div>
                        <div class="quantity-control" aria-label="Quantity for ${item.title}">
                          <button type="button" data-step="${item.id}" data-value="${item.quantity - 1}">-</button>
                          <strong>${item.quantity}</strong>
                          <button type="button" data-step="${item.id}" data-value="${item.quantity + 1}" ${item.stock && item.quantity >= item.stock ? "disabled" : ""}>+</button>
                        </div>
                        <strong class="line-total">${money(item.price * item.quantity)}</strong>
                      </article>
                    `
                  )
                  .join("")
              : `<div class="empty-state"><p>Your bag is empty.</p><a class="primary-button" href="/products.html">Browse books</a></div>`
          }
        </section>

        <aside class="summary-card" aria-label="Order summary">
          <h2>Order summary</h2>
          <div><span>Subtotal (${cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span><strong>${money(total)}</strong></div>
          <div><span>Shipping</span><strong>${total >= 35 || total === 0 ? "Free" : money(4.99)}</strong></div>
          <div class="summary-total"><span>Total</span><strong>${money(total >= 35 || total === 0 ? total : total + 4.99)}</strong></div>
          <button class="primary-button checkout-button" type="button" data-sign-in-trigger ${cart.length ? "" : "disabled"}>Checkout</button>
          <p>You will be asked to sign in to complete your order.</p>
        </aside>
      </div>
    </main>
    ${footer()}
    ${loginModal()}
  `;

  initShell();

  document.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => {
      updateQuantity(button.dataset.step, Number(button.dataset.value));
      render();
    });
  });

  document.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      removeFromCart(button.dataset.remove);
      render();
    });
  });
}

render();
