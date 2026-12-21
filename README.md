<div align="center">
  <img src="favicon.svg" width="88" alt="Aptos icon">

# Aptos

**A layout mockup of a blockchain-wallet landing page with a demo settings dialog.**

[![Live demo](https://img.shields.io/badge/Live%20demo-open-111827?style=for-the-badge)](https://mea6ea6.github.io/crypto-aptos/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![BEM](https://img.shields.io/badge/BEM-000000?style=flat)
![Git](https://img.shields.io/badge/Git-F05032?style=flat&logo=git&logoColor=white)

<img src="docs/screenshots/home-desktop.png" width="720" alt="Aptos home page, desktop">
</div>

## About

Aptos is a single-page front-end layout practice project (Yandex Practicum course) styled after the Aptos Labs brand. It reproduces a wallet-app landing page with a welcome hero, a key-features list and a "Settings (demo)" popup dialog with a few toggle chips. All copy is neutral demo text. It is a static visual mockup only — it has no inputs, stores nothing, sends nothing, and no wallet or backend is involved.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| <img src="docs/screenshots/home-desktop.png" width="360" alt="Home page desktop"> | <img src="docs/screenshots/home-mobile.png" width="180" alt="Home page mobile"> |

**Demo settings popup:**

<img src="docs/screenshots/modal-desktop.png" width="420" alt="Demo settings popup dialog">

## Features

- Welcome hero with a "Settings" call-to-action
- "Key features of the app" icon list
- Native `<dialog>` modal ("Settings (demo)") opened from the header or the main button, with six toggle chips (visual only, nothing is stored)
- Modal open/close and chip toggling in `js/popup.js`
- Responsive layout with no horizontal scroll from 1440 px down to 320 px
- BEM class naming throughout the markup and styles

## Tech stack

- HTML5 (semantic markup, native `<dialog>`)
- CSS3 (Flexbox, Grid, BEM methodology)
- Vanilla JavaScript (no libraries)
- Git

## Project structure

```
crypto-aptos/
├── css/            # stylesheet (style.css)
├── fonts/          # project fonts
├── img/            # logo, icon and popup illustrations (SVG)
├── js/             # popup.js (modal open/close, chip toggling)
├── favicon.svg     # tab icon tile (no square logo mark exists in the source assets)
└── index.html      # single-page markup
```

## Getting started

No build step is required — it is a static layout.

```bash
# open directly
open index.html

# or serve it locally
npx serve .
```

## Notes

Educational layout mockup; not affiliated with the brand; names/logos belong to their owners.

## Related projects

Part of a series of crypto/NFT landing-page layout mockups built while practicing HTML, CSS, JS, Git, Flexbox, Grid and BEM:

- [crypto-doge](https://github.com/Mea6ea6/crypto-doge)
- [crypto-terium](https://github.com/Mea6ea6/crypto-terium)
- [crypto-solscan-1](https://github.com/Mea6ea6/crypto-solscan-1)
- [crypto-solscan-2](https://github.com/Mea6ea6/crypto-solscan-2)
- [crypto-simple-swap](https://github.com/Mea6ea6/crypto-simple-swap)
- [crypto-shib](https://github.com/Mea6ea6/crypto-shib)
- [crypto-serum](https://github.com/Mea6ea6/crypto-serum)
- [crypto-phantom](https://github.com/Mea6ea6/crypto-phantom)
- [crypto-magic-eden](https://github.com/Mea6ea6/crypto-magic-eden)
- [crypto-beastbot](https://github.com/Mea6ea6/crypto-beastbot)
</content>
