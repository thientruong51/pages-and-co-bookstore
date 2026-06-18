import { BookCover } from "./BookCover.js";
import { money } from "../utils/format.js";

function readBook(button) {
  return JSON.parse(decodeURIComponent(button.dataset.heroPayload));
}

function setHeroBook(hero, book) {
  hero.querySelector("[data-hero-book-title]").textContent = book.title;
  hero.querySelector("[data-hero-description]").textContent = book.description;
  hero.querySelector("[data-hero-price]").textContent = money(book.price);
  hero.querySelector("[data-hero-rating]").textContent = `* ${Number(book.rating).toFixed(1)}`;
  hero.querySelector("[data-hero-genre]").textContent = book.genre;
  hero.querySelector("[data-hero-link]").href = `/detail.html?id=${book.id}`;
  hero.querySelector("[data-hero-stage]").setAttribute("aria-label", book.title);

  const cover = hero.querySelector("[data-hero-cover]");
  cover.classList.remove("is-swapping");
  cover.innerHTML = BookCover(book, "hero");
  requestAnimationFrame(() => cover.classList.add("is-swapping"));

  hero.querySelectorAll("[data-hero-option]").forEach((thumbnail) => {
    thumbnail.classList.toggle("is-active", thumbnail.dataset.heroId === String(book.id));
  });
}

export function initProductHeroes() {
  document.querySelectorAll("[data-product-hero]").forEach((hero) => {
    const buttons = [...hero.querySelectorAll("[data-hero-option]")];
    let activeIndex = Math.max(
      0,
      buttons.findIndex((button) => button.classList.contains("is-active"))
    );

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        activeIndex = index;
        setHeroBook(hero, readBook(button));
      });
    });

    if (buttons.length > 1) {
      window.setInterval(() => {
        activeIndex = (activeIndex + 1) % buttons.length;
        setHeroBook(hero, readBook(buttons[activeIndex]));
      }, 5000);
    }
  });
}
