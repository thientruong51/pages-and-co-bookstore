const CART_KEY = "pages-and-co-cart";

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent("cart:updated"));
}

export function addToCart(book, quantity = 1) {
  const cart = getCart();
  const existing = cart.find((item) => String(item.id) === String(book.id));
  const stock = Number(book.stock) || 0;

  if (existing) {
    existing.stock = stock;
    existing.price = book.price;
    existing.coverImage = book.coverImage;
    existing.coverColor = book.coverColor;

    const nextQuantity = existing.quantity + quantity;
    if (stock && nextQuantity > stock) {
      existing.quantity = stock;
      saveCart(cart);
      return { ok: false, reason: "stock", quantity: existing.quantity, stock };
    }

    existing.quantity = nextQuantity;
  } else {
    if (stock && quantity > stock) {
      return { ok: false, reason: "stock", quantity: 0, stock };
    }

    cart.push({
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      coverImage: book.coverImage,
      coverColor: book.coverColor,
      stock,
      quantity
    });
  }

  saveCart(cart);
  return { ok: true, quantity, stock };
}

export function updateQuantity(id, quantity) {
  const nextCart = getCart()
    .map((item) => {
      if (String(item.id) !== String(id)) {
        return item;
      }

      const stock = Number(item.stock) || 0;
      const nextQuantity = stock ? Math.min(quantity, stock) : quantity;
      return { ...item, quantity: nextQuantity };
    })
    .filter((item) => item.quantity > 0);

  saveCart(nextCart);
}

export function removeFromCart(id) {
  saveCart(getCart().filter((item) => String(item.id) !== String(id)));
}

export function getCartCount() {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

export function getCartTotal() {
  return getCart().reduce((total, item) => total + item.price * item.quantity, 0);
}
