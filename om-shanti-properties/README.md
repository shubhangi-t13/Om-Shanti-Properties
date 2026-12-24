# Om Shanti Properties — Website

One-page informational website for **Om Shanti Properties** (a unit of Om Shanti Consultants), Harmu, Ranchi. Serving the society since 1997.

- Plain HTML, CSS and JavaScript. No build step, no framework.
- English / Hindi toggle, rule-based chatbot, WhatsApp enquiry forms, property guides.

## Project structure

```
index.html        page structure and content
css/style.css     all styling
js/script.js      translations (EN/HI), chatbot, forms, animations
assets/logo.jpg   company logo
```

## Run locally

Open `index.html` in a browser, or in VS Code use the *Live Server* extension (right-click `index.html` → Open with Live Server).

## Deploy (free)

Upload the whole folder to Netlify or Cloudflare Pages, or enable GitHub Pages on this repo (Settings → Pages → Branch: main, folder: /root).

## Where to edit

- Text and translations: the `T = { en: {...}, hi: {...} }` object at the top of `js/script.js`
- Phone, WhatsApp, email: search for `8580170008`, `8987508596`, `osp.ranchi@gmail.com`
- Colours and fonts: CSS variables at the top of `css/style.css`
