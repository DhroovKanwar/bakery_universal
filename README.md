# The Gilded Oven — Premium Bakery Storefront

A production-ready, fully responsive bakery e-commerce frontend built with **React 19**, **Vite**, **Tailwind CSS**, **React Router**, and **Framer Motion**. All product/content data is static JSON, structured so a Laravel (or any REST) backend can be dropped in later with minimal refactoring.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Folder structure

```
src/
  components/
    layout/      Navbar, Footer, Layout shell
    common/      Container, SectionHeading, Badge, StarRating, QuantitySelector,
                 Skeleton, EmptyState, Squiggle (brand signature mark)
    home/        Hero, Categories, FeaturedProducts, WhyChooseUs, AboutBakery,
                 Testimonials, InstagramGallery, Newsletter
    product/     ProductCard, ProductGrid, ProductGallery, RelatedProducts
    shop/        SearchBar, FilterSidebar, SortDropdown, Pagination
    cart/        CartDrawer, CartItem, OrderSummary, CouponForm
    checkout/    ShippingForm, DeliveryDate, PaymentMethod
  pages/         Home, Shop, ProductDetails, Cart, Checkout, About, Contact, NotFound
  context/       CartContext.jsx — cart state via useReducer + localStorage
  data/          products.json, categories.json, testimonials.json, instagram.json
  utils/         constants.js, formatCurrency.js
```

## Swapping in a real backend

Every data-driven component reads from `src/data/*.json` via plain imports. To connect a Laravel API:

1. Replace the JSON imports (e.g. `import products from '../data/products.json'`) with a `fetch()`/`axios` call to your endpoint, returning the same shape.
2. `Shop.jsx` and `ProductDetails.jsx` currently filter/sort client-side — move that logic into query params against your API when ready (the UI and state already assume paginated, filterable results).
3. `CartContext.jsx` persists to `localStorage`; swap the `useEffect` persistence for a `/cart` sync call if you want server-side carts.
4. `Checkout.jsx`'s `handlePlaceOrder` is stubbed with a `setTimeout` — replace with your order-creation POST request.
5. `Newsletter.jsx` and `Contact.jsx` forms are stubbed client-side — wire to your mail/CRM endpoints.

## Design system

- **Colors**: warm cream background (`#FBF5E9`), deep brown ink (`#3B2A1E`), caramel gold accent (`#C68A2E`), berry accent (`#6E2439`) — all defined in `tailwind.config.js`.
- **Type**: Fraunces (display/serif) + Manrope (body), loaded via Google Fonts in `index.html`.
- **Signature motif**: a hand-piped icing squiggle (`components/common/Squiggle.jsx`) used under section headings throughout.
