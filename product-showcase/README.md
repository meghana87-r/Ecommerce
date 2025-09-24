# Product Showcase

A fast, no-backend product gallery with search, category/price filters, sorting, and a modal with optional Swiper carousel.

## Quick Start

1. Open `index.html` in your browser (double click on Windows).
2. Try filters and click "Quick view" to see the modal gallery.

## Customize Products

- Edit `js/app.js` and modify the `products` array. Each product supports:
  - `id`, `name`, `description`, `category`, `price`, `images` (array of URLs), optional `tag`.

## Notes

- Swiper is included via CDN and only used if loaded. You can remove the Swiper `<link>` and `<script>` from `index.html` if you don't need the carousel.
- All assets are loaded from Unsplash; replace with your own URLs or put files in `assets/`.


