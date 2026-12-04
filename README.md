# Shivam Kumar – Portfolio (React + Vite)

## Run
```
npm install
npm run dev        # http://localhost:5173
```
Requires Node.js 18 or newer.

## Build and deploy
```
npm run build      # outputs /dist (relative paths, works on any static host or subfolder)
npm run preview
```

## Structure
- `src/App.jsx` – all sections and animations (Hero, About, Work showcase, Experience, Contact)
- `src/data.js` – projects: descriptions, tech, store links, screenshot paths
- `src/styles.css` – styles; colour tokens are at the top (`:root`)
- `public/assets/` – photo, screenshots, banners

## Edit
- Replace a screenshot: overwrite the file in `public/assets/screens` with the same name.
- Add a project: add an entry to the `P` array in `src/data.js` and list its images in `SHOTS`.
