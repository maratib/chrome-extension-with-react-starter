# Chrome Extension with React Starter

1. Run `npm run build` (or `npm run dev` for watch mode).
2. In Chrome open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and choose the **`extension`** folder inside this project (not the repo root).

Chrome needs `manifest.json`, `background.js`, and `index.html` in the same folder — those are emitted into **`extension/`** by the build.
