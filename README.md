# Om Shanti Properties — Website

A responsive, bilingual (English / Hindi) one-page website built for **Om Shanti Properties**, a property consultancy in Harmu, Ranchi, serving the society since 1997 (a unit of Om Shanti Consultants).

## Features

- English / Hindi language toggle
- Rule-based chatbot ("Shanti Assistant") with WhatsApp handoff
- WhatsApp-linked enquiry form and "List your property" form
- Services for sale, purchase, rent and lease, plus conversion, renovation, interiors, Vastu and legal help, and bank loans
- Fees section and "Buy vs Rent" guide
- Documents checklist (buying, selling, renting) and property guides
- FAQ, process timeline and contact section with map
- Mobile-friendly layout with scroll animations
- Local business structured data (JSON-LD) for SEO

## Tech Stack

HTML5, CSS3 and vanilla JavaScript. No framework and no build step.

## Project Structure

```
index.html        page structure and content
css/style.css     all styling
js/script.js      translations, chatbot, forms and animations
assets/logo.jpg   company logo
```

## Run Locally

Open `index.html` in a browser, or use the **Live Server** extension in VS Code
(right-click `index.html` → Open with Live Server).

## Deployment

Static site, so it can be hosted for free on Netlify, Cloudflare Pages or GitHub Pages.

## Customising

- Text and translations: the `T = { en: {...}, hi: {...} }` object at the top of `js/script.js`
- Contact details: search for the phone, WhatsApp and email values in `index.html` and `js/script.js`
- Colours and fonts: CSS variables at the top of `css/style.css`

## Note

Built for a real business. The company name, logo and contact details belong to Om Shanti Properties. Property cards in the carousel are labelled samples.

## Author

Built by Shubhangi.
