# Wanderloom — animated travel website

React + TypeScript + Vite, with Framer Motion for animation.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## What's inside

| Section | Animation / feature |
| --- | --- |
| Hero | Ken-Burns photo slideshow, word-by-word title reveal, rotating word, plane flying a dotted route, parallax on scroll, India/Abroad quick search |
| Marquee | Tilted ticker of destinations |
| Destinations | India / Abroad / All filter with sliding pill, live search, 3D tilt cards with glare, detail modal with gallery |
| Experiences | Sticky section that scrolls cards sideways as you scroll down |
| Stats | Count-up numbers when visible |
| Booking | Validated form, live boarding-pass preview, GST price breakdown, "printing" + CONFIRMED stamp + confetti |
| My Trips | Slide-in drawer of saved boarding passes (localStorage), cancel bookings |
| Stories | Rotating postcard testimonials |
| Footer | Animated wave, newsletter signup |

## Customising

- Destinations, prices (INR), photos: `src/data/destinations.ts`
- Colours and fonts: CSS variables at the top of `src/styles.css`
- Photos come from Unsplash (`images.unsplash.com`).

Bookings are stored in the browser's localStorage only. There is no backend or payment yet.
