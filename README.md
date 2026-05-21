# RouteX Travel Frontend

Production-ready static frontend for a premium travel agency website.

## Features

- Responsive homepage for tours, destinations, hotels, cars, reviews, and contact.
- Multipage catalog: `destinations.html`, `tours.html`, `hotels.html`, `cars.html`, `contact.html`.
- Reusable detail page: `details.html?type=tour&id=maldives-ocean-villa` and similar links from every card.
- Expanded catalog data with destination, bed, room, car specs, pricing, features, inclusions, amenities, and itineraries.
- Catalog customization controls for destinations, tours, hotels, and cars: search, filters, budgets/specs, sorting, reset, and live result counts.
- SEO metadata, Open Graph tags, canonical URL, sitemap, robots file, and schema.org TravelAgency JSON-LD.
- Accessible skip link, mobile navigation, focus states, semantic sections, and validated forms.
- Data-driven cards in `script.js` so tours, hotels, cars, and reviews are easy to update.
- Frontend-only form handling with user feedback. Connect the forms to a backend or form service before accepting real bookings.

## Commands

```bash
npm run check
npm run dev
```

## Deploy

Deploy the folder as a static site on Netlify, Vercel, GitHub Pages, or any normal hosting server.

Before going live, replace `https://routex.example.com/` in `index.html`, `robots.txt`, and `sitemap.xml` with the real domain.
