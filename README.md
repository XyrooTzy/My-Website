# Auriya System — static website

A responsive Auriya System landing page inspired by the section structure of the supplied HNX Project reference. The visual design is original and uses real browser glass rendering primitives: translucent surfaces, `backdrop-filter` blur/saturation, layered light reflections, subtle borders, and restrained highlights.

## Included

- `index.html` — page structure and content
- `styles.css` — responsive styling and glass surfaces
- `app.js` — navigation, feature tabs, FAQ, and public configuration rendering
- `config.js` — public site configuration
- `favicon.svg` — brand icon

## No-backend behavior

The site has no custom server, database, account system, analytics, or API dependency. It is a static frontend and can be deployed to any static hosting service. A hosting provider still serves the files over HTTP/HTTPS; “no server” here means no application backend is required.

There is no visitor-facing Settings panel or browser-local settings. The website reads its public content and **Get it application** destination directly from `config.js`. To update the site, edit that file as the owner and upload/redeploy the updated folder.

## Add an application download URL

Use a direct HTTPS APK URL or an official app-store listing URL. The download button opens the configured URL in a new tab. Set the link only in `config.js` before publishing. There is no visitor-facing settings panel.

## Preview locally

Open `index.html` directly in a browser. No build step or package installation is required. Some browser security settings can limit local-file behavior; static hosting is the most reliable preview method.

## Telegram community link

Set `telegramUrl` in `config.js` to the official Auriya Telegram channel or group URL. The Telegram button remains disabled until a valid HTTP(S) URL is configured.
