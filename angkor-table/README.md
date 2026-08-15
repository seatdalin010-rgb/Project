# Angkor Table 🍽️

A responsive, multi-page front-end website for a fictional Khmer restaurant, built with **semantic HTML5, vanilla CSS (Grid/Flexbox) and vanilla JavaScript** — no frameworks, no backend.

## Problem & target user
Diners in Phnom Penh want to browse a restaurant's real menu, customize an order (size, toppings, quantity) and book a table online, without a heavy app. Angkor Table is a lightweight ordering + reservation site that runs entirely in the browser.

## Pages
| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Branding, hero, categories, popular dishes, promo, story, testimonials |
| Menu | `pages/menu.html` | 20 dishes rendered from data, search, category + attribute filters, sort, empty state |
| Food Detail | `pages/food-detail.html` | Size, toppings, quantity, special instructions, live price calculation |
| Cart / Order | `pages/cart.html` | Order list, quantity controls, subtotal/delivery/total, persisted in localStorage |
| About | `pages/about.html` | Restaurant story, gallery, service info, map placeholder, contact |
| Reservation | `pages/reservation.html` | Reservation form + general contact form, full validation |

## Folder structure
```
angkor-table/
  index.html
  pages/
    menu.html
    food-detail.html
    cart.html
    about.html
    reservation.html
  css/
    style.css        (design tokens, layout, components)
    responsive.css    (tablet + mobile breakpoints)
  js/
    data.js           (menu items + toppings — single source of truth)
    main.js            (shared: nav toggle, cart badge, toast, open/closed status)
    menu.js             (search / filter / sort / render)
    detail.js            (size, toppings, qty, price calc, add-to-order)
    cart.js               (render cart, qty controls, totals, clear order)
    reservation.js         (form validation for both forms)
  README.md
```

## Key JavaScript behavior
- **Data-driven rendering**: every food card on every page is generated from the `MENU_DATA` array in `js/data.js` — nothing is hard-coded in HTML.
- **Search & filter**: the menu page filters by name/ingredient keyword, category, vegetarian, max price, min rating and availability, with an empty-state message when nothing matches.
- **Customized pricing**: the detail page recalculates the unit price live as size and toppings change, then multiplies by quantity.
- **localStorage**: the cart persists across page refreshes under the key `angkorTableCart`; the cart badge in the nav updates on every page.
- **Validation**: both forms on the reservation page block empty/invalid fields (name, phone, email, date not in the past, time, 1–20 guests) and show inline error messages plus a success banner on valid submit.
- **Bonus**: an open/closed indicator (`data-open-status`) checks the current browser time against 10:00–22:00.

## Design
Palette and type were chosen to evoke carved sandstone and temple lacquer rather than a generic template: warm stone/cream backgrounds, gilded gold accents, and a lacquer-red primary action color, with a triple-tower Angkor silhouette used as a recurring signature motif (logo mark + section divider). Display type is Cormorant Garamond; body type is Jost.

## Responsive behavior
- **Desktop (1024px+)**: 4 cards per row, full navigation.
- **Tablet (768–1023px)**: 2 cards per row, condensed layout.
- **Mobile (below 768px)**: 1 card per row, collapsible hamburger navigation.

## Team member contributions
_Fill in per group member, e.g.:_
- **[Name]** — Home page, navigation, global CSS design system
- **[Name]** — Menu page, search/filter/sort JavaScript
- **[Name]** — Food detail page, price calculation logic
- **[Name]** — Cart page, localStorage persistence
- **[Name]** — About page, Reservation/Contact forms + validation

## How to run
No build step required — open `index.html` in a browser, or serve the folder with any static server (e.g. `npx serve .` or the VS Code "Live Server" extension).
