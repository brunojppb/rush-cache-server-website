# Rush Cache Server Website

Landing page for [Rush Cache Server](https://github.com/brunojppb/rush-cache-server), a high-performance HTTP caching server written in Rust for [Rush](https://rushjs.io/) monorepos.

## Development

```bash
npm install
npm run dev
```

## Build

Generates a fully static site (HTML, CSS, JS) in the `out/` directory, ready for deployment to any static hosting provider.

```bash
npm run build
```

## Deploy

The `out/` directory can be deployed to Cloudflare Pages, Vercel, Netlify, or any static file host.
