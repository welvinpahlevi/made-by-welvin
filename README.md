# MADE BY WELVIN — Website draft

Responsive static portfolio website. This is a draft and does not publish or change the live website.

## Files
- `index.html` — page content and SEO metadata
- `styles.css` — desktop and mobile responsive styling
- `script.js` — mobile navigation, portfolio rendering, inquiry form
- `selected-work.js` — the only file needed to update the four Selected Work videos

## Update Selected Work
Open `selected-work.js`. Replace the Google Drive IDs in the four entries. Keep the IDs only (not the full URL). To reorder videos, move the entries up or down. To use a different number of videos, add or remove entries; the website grid adjusts automatically up to four.

Google Drive videos must be shared as **Anyone with the link / Viewer**.

## Contact form status
The form currently opens a pre-filled email draft addressed to `welvinpahlevi@gmail.com` using the visitor's email app. Only the email field is required; name, WhatsApp, service, quantity and project details are optional. It does not yet store submissions in a website dashboard. To receive submissions directly without relying on the visitor's email app, connect a Formspree endpoint before publishing.

## Publish
The site is not deployed by this draft. Once approved, upload these files to the existing `made-by-welvin` GitHub repository and let Vercel deploy. Do not change domain DNS unless Vercel asks for specific records.
