export function MarqueeStrip(label = "PAGES & CO.") {
  const items = Array.from({ length: 8 }, () => `<span>${label}</span>`).join("");

  return `
    <div class="marquee-strip" aria-hidden="true">
      <div class="marquee-track">${items}</div>
    </div>
  `;
}
