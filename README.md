# A Little World of Ruba ❤️

A personal, animated digital birthday keepsake website built with **React**, **Vite**, **modern CSS**, and **Framer Motion**.

---

## Project Structure

```text
├── public/
│   └── images/
│       └── ruba-letter-card.jpg    # Birthday letter image featured in the Letter section
├── src/
│   ├── components/
│   │   ├── AmbientBackground.jsx
│   │   ├── ClosingScreen.jsx
│   │   ├── LetterSection.jsx
│   │   ├── OpeningScreen.jsx
│   │   ├── ScrollNavigation.jsx
│   │   └── SurpriseSection.jsx
│   ├── data/
│   │   └── content.js              # Edit all text & letter image path here
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── package.json
```

---

## How to Run Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

---

## How to Edit Text & Replace the Letter Image

1. **Replace the Letter Image**:
   - Place your new image file inside `public/images/` (e.g., `public/images/my-card.jpg`).
   - Update `cardImage` inside `LETTER_CONTENT` in [`src/data/content.js`](src/data/content.js).
2. **Edit Any Section Text**:
   - **Opening Screen**: Edit `OPENING_CONTENT` in [`src/data/content.js`](src/data/content.js).
   - **Emotional Letter**: Edit `LETTER_CONTENT` in [`src/data/content.js`](src/data/content.js).
   - **Surprise Message**: Edit `SURPRISE_CONTENT` in [`src/data/content.js`](src/data/content.js).
   - **Closing Screen**: Edit `CLOSING_CONTENT` in [`src/data/content.js`](src/data/content.js).
