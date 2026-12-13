# NEXORA — Electronics & Gadgets Campaign Website (Template 03)

A futuristic, responsive static marketing and product showcase website for **NEXORA**, a fictional personal electronics and smart devices brand. Built as Website 03 of a reusable 8-website campaign template library.

## Technology Stack

- **HTML5** — Semantic, accessible page structure
- **CSS3** — Custom properties (CSS variables), Flexbox, CSS Grid, subtle neon glow effects, and responsive breakpoints
- **Vanilla JavaScript (ES6+)** — Zero frameworks, zero external runtime dependencies

## Features

- **Dark Futuristic Visual System** (`#080B12` obsidian canvas, `#7C5CFC` electric violet & `#00D4FF` cyan accents)
- **Centralized Content Configuration** (`js/config.js`) for instant brand and campaign reuse
- **Announcement Bar & Sticky Glassmorphic Navigation** with active section highlighting on scroll
- **Responsive Mobile Drawer Menu** with keyboard (`Esc`) support
- **Full-Width Hero Showcase** with subtle animated background grid and glow orbs
- **Featured Flagship Product** (`NEXORA X1 Pro`) with spec highlights and quick-view modal
- **6-Category Ecosystem Grid** (Smartphones, Laptops, Audio Devices, Smartwatches, Smart Home, Accessories)
- **Trending Products Grid** with illustrative INR pricing and interactive detail modals (no cart/checkout)
- **Innovation & Why Choose NEXORA** split and pillar layouts
- **Promotional Campaign Banner** and **Static Contact & Studio Information** (zero data collection, zero forms, zero cart/checkout)
- **Scroll Reveal Animations** via `IntersectionObserver` and **Back-to-Top** button

## Folder Structure

```text
nexora-electronics/
│
├── index.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── config.js
│   └── script.js
│
├── assets/
│   ├── images/
│   └── icons/
│
├── README.md
└── .gitignore
```

## How to Run Locally

1. Download or clone the `nexora-electronics` folder.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
3. *(Optional)* Serve with a local static server such as VS Code Live Server or:
   ```bash
   npx serve .
   ```

## How to Customize Brand Information

All campaign copy, navigation links, product names, prices, categories, contact details, and social links live in `js/config.js`.

1. Open `js/config.js`.
2. Edit `window.NEXORA_CONFIG` values:
   - `brand`: Brand name, description, and copyright text
   - `announcement`: Top bar message and link
   - `hero`: Eyebrow, heading, description, CTA labels, and stats
   - `featuredProduct`: Flagship product name, INR price, features, and image
   - `categories.items`: Category titles, descriptions, and images
   - `trending.items`: Product cards, illustrative prices, and modal specs
   - `contact` & `socials`: Email, phone, location, and social URLs
3. Save and refresh `index.html`.

## How to Replace Images

1. Place your new `.jpg`, `.png`, `.webp`, or `.svg` files inside `assets/images/`.
2. Update the corresponding `image` path and `imageAlt` description in `js/config.js` (and fallback `src` attributes in `index.html` if desired).
3. Keep each product and category card mapped to a distinct image for visual variety.

## Deployment

### GitHub Pages
1. Push the contents of `nexora-electronics/` to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.

### Netlify
1. Log in to Netlify and click **Add new site → Deploy manually** (or connect your Git repository).
2. Drag and drop the `nexora-electronics/` folder into the upload area (no build command or publish directory override needed).
