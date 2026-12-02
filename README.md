# XDragNDrop

React + Vite app to reorder the digits 0-9 with native HTML5 drag and drop.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it works

- Ten draggable boxes in a 2 x 5 grid.
- Dropping a box moves it to the target spot and shifts the others by one place (`src/utils/reorder.js`), so it is not a swap.
- The dragged box fades out and the box under the cursor gets a dashed highlight.

## Deploy (Vercel)

```bash
npx vercel --prod
```
