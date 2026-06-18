export function money(value) {
  return `$${Number(value).toFixed(2)}`;
}

export function truncate(text, max = 22) {
  return text.length > max ? `${text.slice(0, max - 1)}...` : text;
}
