import { getCartCount } from "../cartStore.js";
import { initProductHeroes } from "./initProductHero.js";

function initScrollReveal() {
  const revealTargets = [
    ".section-block",
    ".section-heading",
    ".spotlight",
    ".promo",
    ".catalog-title",
    ".catalog-toolbar",
    ".catalog-results",
    ".book-detail",
    ".detail-cover-wrap",
    ".detail-content",
    ".cart-layout",
    ".cart-page h1",
    ".site-footer",
    ".footer-grid section",
    ".marquee-strip"
  ];
  const nodes = [...document.querySelectorAll(revealTargets.join(","))];
  const cards = [...document.querySelectorAll(".book-card, .cart-item, .genre-card, .spec-grid div")];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  nodes.forEach((node) => node.classList.add("reveal-on-scroll"));
  cards.forEach((card, index) => {
    card.classList.add("reveal-on-scroll", "reveal-on-scroll--card");
    card.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 55}ms`);
  });

  const revealNodes = [...nodes, ...cards];

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.12
    }
  );

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      revealNodes.forEach((node) => observer.observe(node));
    });
  });
}

export function initShell() {
  const modal = document.querySelector("[data-modal]");
  const signInButtons = document.querySelectorAll(".sign-in-button, [data-sign-in-trigger]");
  const closeButton = document.querySelector(".modal-close");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  const homeHero = document.querySelector(".home-hero-frame");
  const header = document.querySelector(".site-header");

  signInButtons.forEach((signInButton) => signInButton.addEventListener("click", () => {
    modal.hidden = false;
    document.body.classList.add("has-modal");
  }));

  closeButton?.addEventListener("click", () => {
    modal.hidden = true;
    document.body.classList.remove("has-modal");
  });

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.hidden = true;
      document.body.classList.remove("has-modal");
    }
  });

  navToggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  window.addEventListener("cart:updated", () => {
    document.querySelectorAll("[data-cart-count]").forEach((node) => {
      node.textContent = getCartCount();
    });
  });

  if (homeHero && header) {
    header.classList.add("site-header--home");

    const observer = new IntersectionObserver(
      ([entry]) => {
        header.classList.toggle("is-after-hero", !entry.isIntersecting);
      },
      { rootMargin: "-86px 0px 0px 0px", threshold: 0 }
    );

    observer.observe(homeHero);
  }

  initProductHeroes();
  initScrollReveal();
}
