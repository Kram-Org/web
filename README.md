# Kram

Kram’s homepage introduces our open source work and gives visitors two ways to support it. Join [Kram on Patreon](https://www.patreon.com/cw/KramOrg) or donate BTC, ETH, TRX, SOL or TON using a wallet address or QR code.

[GitHub](https://github.com/Kram-Org) · [X](https://x.com/kramorg_offc) · [Email](mailto:kramOrg@duck.com)

![Kram homepage with the orbital globe, Patreon link and five donation wallets](assets/preview.webp)

## Preview

Open [index.html](index.html) in a browser. No build or package installation is needed. To test with a local web server, run this command from the repository root and visit [localhost](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

All fonts, icons and images load locally. Visiting GitHub, Patreon or X requires an internet connection. The links and wallet addresses work without JavaScript. On HTTPS or localhost, `wallets.js` adds clipboard support and QR dialogs. If copying is blocked, the page selects the address for manual copying.

## Hosting on GitHub Pages

Keep `index.html`, `style.css`, `wallets.js` and `assets/` together at the repository root. All asset paths are relative, so the site works under a project path like `/web/`.

To make the site public, go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, then select `main` and `/(root)` and save. When deployment finishes, open the link shown under **Settings → Pages**.

## Changing a wallet

Each address lives in a `<code>` element in [index.html](index.html). The copy button and the dialog read that text directly. If an address changes, replace its matching `assets/<ticker>.png` with a QR code containing the exact address in plain text. Scan the displayed code and compare it with the receiving wallet before publishing.

## Credits

- Kram supplied the logo, icons and display lettering. The globe illustration uses public domain land data from [Natural Earth](https://www.naturalearthdata.com/).
- [Onest](https://github.com/googlefonts/onest) by the Onest Project Authors is distributed under the [SIL Open Font License](assets/OFL.txt).
- The GitHub, Patreon, X and TON marks come from [Simple Icons](https://simpleicons.org/). The other currency marks come from [Cryptocurrency Icons](https://github.com/atomiclabs/cryptocurrency-icons) by Christopher Downer, with an adjusted Solana background. Both icon collections use CC0 1.0. Trademarks belong to their respective owners.
