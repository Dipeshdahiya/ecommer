Cloth Shop is a minimal clothing e-commerce demo built with Next.js App Router and Tailwind CSS. It includes a home page, catalog, product detail, cart with local persistence, and a basic checkout flow.

## Getting Started

Run the development server:

```bash
pnpm dev
```

Open http://localhost:3000.

## Project structure

- `src/lib/types.ts` product and cart types
- `src/lib/data.ts` mock product catalog (Unsplash images)
- `src/context/CartContext.tsx` cart provider with localStorage
- `src/app/page.tsx` home with featured products
- `src/app/catalog/page.tsx` catalog grid
- `src/app/product/[slug]/page.tsx` product detail with add-to-cart
- `src/app/checkout/page.tsx` checkout form and order summary
- `src/app/api/*` example API routes

## Notes

Images are pulled from Unsplash and allowed via `next.config.ts` image remotePatterns.

This app is client-side for cart/checkout; orders API is a stub.

