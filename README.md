# Where the Light Finds You

A little New Year 2027 digital keepsake letter created for **Bhumii**, by **Vaish**.

## Features

- **5 Connected Scenes**: Dream Arrival → The Little Messenger → Envelope Opening → Handwritten Letter → Towards the Light (golden-hour meadow).
- **Interactive Animated Cat Messenger**: Cute original white SVG cat sitting above the envelope with blinking, breathing, ear twitch, swinging paws, waving, and a 3-tap surprise message.
- **Password-Protected Seal**: Tapping the envelope or *"Open the letter"* prompts for the quiet little key (`Bhumi`, case-insensitive).
- **Realistic Botanical Sunflowers**: Two animated, swaying, **moveable (draggable)** realistic sunflowers placed cleanly **outside** the letter and envelope. Tap either sunflower to reveal a gentle reminder:
  - *"Never lose your spark."*
  - *"Bloom at your own pace."*
- **Genuine Handwritten Letter**: Selectable HTML text styled with **Caveat** and **Alex Brush** calligraphy on aged parchment with subtle paper fibers, fold marks, and an animated ink-underline signature (`Vaish`).
- **Keepsake Print / Save as PDF**: Clean dedicated `@media print` stylesheet that hides all UI controls and preserves the letter design when clicking **Keep this letter**.
- **Privacy & Accessibility**: `noindex, nofollow` metadata, `robots.txt`, `X-Robots-Tag` headers in `vercel.json`, keyboard navigation, visible focus states, and full `prefers-reduced-motion` support. No analytics, no trackers, no backend, no cookies.

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Edit the Letter or Password

All editable copy, scene lines, sunflower notes, and the password live in a single file:

- `src/content/letter.ts`

## GitHub Push Instructions

```bash
git init
git add .
git commit -m "A little letter for a new beginning"
git branch -M main
git remote add origin https://github.com/Vaishampayan-salunke/where-the-light-finds-you.git
git push -u origin main
```

## Deploy to Vercel

1. Open [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import the `where-the-light-finds-you` repository.
3. Confirm these build settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
   - **Environment Variables**: None
4. Click **Deploy**.

> **Privacy note**: `noindex` metadata, `robots.txt`, and `X-Robots-Tag` headers ask search engines not to index the site, and the password prompt provides a gentle opening experience — however, a public static Vercel deployment is not cryptographically private against anyone who inspects the source bundle or knows the URL.
