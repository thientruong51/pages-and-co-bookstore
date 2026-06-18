# Pages & Co. Bookstore

A responsive frontend bookstore website built for a frontend developer technical test. The project recreates a modern editorial bookshop experience with reusable UI components, responsive layouts, product discovery, book details, and a client-side shopping cart.

## Features

- Responsive layouts built with pure CSS, Flexbox, and Grid
- Reusable JavaScript UI components
- Home, product catalogue, product detail, and cart pages
- Search, genre filtering, sorting, and pagination
- Product data loaded from MockAPI
- Automatic fallback to local book data if the API is unavailable
- Cart state persisted in the browser

## Tech stack

- Semantic HTML5
- CSS3
- Vanilla JavaScript (ES modules)
- Vite

## Pages

- `index.html` — homepage
- `products.html` — product catalogue
- `detail.html` — book details
- `cart.html` — shopping cart

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
```

Create an environment file by copying `.env.example` to `.env`:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Then replace the placeholder with the supplied MockAPI endpoint:

```env
VITE_MOCKAPI_BOOKS_URL=https://your-mockapi-project.mockapi.io/books
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal.

## Data setup

The public repository intentionally excludes `.env`. Reviewers can either:

1. Copy `.env.example` to `.env` and add the provided MockAPI URL.
2. Use the submitted ZIP archive, which includes the prepared `.env` file.
3. Run the project without an API URL; it will automatically use `data/mockapi-books.json`.

Do not commit private API keys or sensitive credentials to a public repository.

## Production build

```bash
npm run build
npm run preview
```

## Repository

https://github.com/thientruong51/pages-and-co-bookstore
