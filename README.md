# NewsHub — Modern News & Magazine Website

A fully responsive, professional news magazine website built with pure HTML, CSS, and JavaScript. Features a modern design with smooth animations, dark mode, and a complete content layout suitable for any news, blog, or magazine publication.

---

## Features

### Layout & Design
- Sticky navigation bar with multi-level dropdown menus
- Top bar with live date, rotating breaking-news ticker, and social links
- Full-width hero slider with autoplay (powered by Swiper.js)
- Three side hero cards with hover effects
- Animated stats counter strip
- Featured "latest news" grid with category badges
- Themed category zones (Technology, Sports, Entertainment) with unique colors
- Full-bleed video promotional block with pulsing play button
- Editorial mosaic grid (5 cards in a creative layout)
- Two-column lifestyle/travel zone
- Instagram-style image strip
- Multi-column footer with recent posts and social icons

### Sidebar Widgets
- Editor / author card with social links
- Tabbed trending widget (Popular / Recent / Comments)
- Categories with post counts
- Newsletter subscription with gradient background
- Social counter tiles (Facebook, Twitter, Instagram, YouTube)
- Tag cloud
- Advertisement slot

### Pages Included
1. `index.html` — Homepage with all magazine sections
2. `category.html` — Category page with filter buttons & pagination
3. `article.html` — Single article page with rich body, author box, related posts, comments and comment form
4. `about.html` — About page with team grid, values, and CTA
5. `contact.html` — Contact page with info cards, form, and embedded map

### Interactive Features
- Light / dark mode toggle (persists in localStorage)
- Full-screen search overlay with keyboard shortcuts (`Esc` to close)
- Animated mobile hamburger menu with collapsible dropdowns
- Sticky navigation that adapts on scroll
- Animated count-up statistics (Intersection Observer)
- Tabbed trending widget
- Category filter buttons (on category page)
- Scroll-to-top button (appears after scroll)
- Animated page loader
- Smooth scroll animations via AOS library
- Form feedback (visual confirmation on submit)

### Responsive Design
The site is fully responsive across:
- Desktop (≥1280px)
- Large tablet (≤1100px)
- Tablet landscape (≤992px) — mobile nav kicks in
- Tablet portrait (≤768px)
- Mobile (≤480px)
- Small mobile (≤360px)

Honors `prefers-reduced-motion` for accessibility.

---

## Project Structure

```
Jannah02-no3/
├── index.html          # Homepage
├── category.html       # Category / archive page
├── article.html        # Single post page
├── about.html          # About us page
├── contact.html        # Contact page
├── README.md
├── css/
│   ├── style.css       # Main stylesheet (with light & dark mode)
│   └── responsive.css  # Mobile-first responsive rules
└── js/
    └── main.js         # All interactivity
```

---

## How to Run

This is a fully static site — no build step or server required.

### Option 1: Open Directly
Simply double-click `index.html` to open it in your browser.

### Option 2: Local Server (Recommended)
For best results (some assets work better over HTTP):

**Using Python:**
```bash
cd d:\Jannah02-no3
python -m http.server 8000
```
Then visit: `http://localhost:8000`

**Using Node:**
```bash
npx serve .
```

**Using VS Code:**
Install the "Live Server" extension and right-click `index.html` → "Open with Live Server".

---

## Customization

### Change Brand Colors
Edit the CSS variables at the top of `css/style.css`:

```css
:root {
    --primary: #e63946;        /* main brand color */
    --primary-dark: #c1121f;
    --secondary: #1d3557;      /* dark accent */
    --accent: #f1c40f;         /* highlight */
}
```

### Category Colors
Each category has its own color, configurable in the same variables block:

```css
--c-tech: #3b82f6;
--c-politics: #e63946;
--c-business: #16a34a;
--c-sports: #f59e0b;
--c-ent: #a855f7;
--c-lifestyle: #ec4899;
--c-travel: #06b6d4;
```

### Replace the Logo
Edit the `.logo` block in the header section of any HTML file. Replace `<i class="fas fa-newspaper"></i>` with your own `<img>` tag.

### Change Fonts
Update the Google Fonts link in the `<head>` and the `--ff-sans` / `--ff-serif` variables.

### Replace Images
All images are loaded from Unsplash via direct URLs. Swap any `src="https://images.unsplash.com/..."` with your own image paths.

---

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — Grid, Flexbox, custom properties, gradients, animations
- **Vanilla JavaScript** — no framework dependencies
- **Swiper.js** (CDN) — for the hero slider
- **AOS.js** (CDN) — for on-scroll animations
- **Font Awesome 6** (CDN) — icons
- **Google Fonts** — Poppins (sans), Playfair Display (serif), Roboto Slab

All external libraries are loaded from CDNs, so no install/build step is required.

---

## Browser Support

Works in all modern browsers:
- Chrome / Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile Safari & Chrome on Android

---

## Notes

- This is a fully original design built with generic, standard news-magazine layout patterns. All copy, color choices, and asset selections are original.
- Images are sourced from [Unsplash](https://unsplash.com) and are free to use under the Unsplash license.
- The contact form and newsletter forms are visual demos — wire them up to your own backend or service (Formspree, Mailchimp, etc.) for production use.
- Replace placeholder phone numbers, addresses, and social links before deploying.

---

## License

This project is provided as-is for your personal or commercial use. Modify, extend, and ship it however you like.
