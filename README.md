# Currency Converter (Vanilla JS)

A small, client-side currency converter built with vanilla HTML, CSS and JavaScript. This project uses a free currency rates CDN and a country-to-flag mapping to display country flags alongside currency selectors.

## Table of contents

- Project overview
- Files
- How it works
- Usage
- Development
- Troubleshooting
- License

## Project overview

This is a lightweight, zero-dependency currency converter that runs entirely in the browser. It provides:

- An amount input
- Two currency selectors (From / To)
- Country flags next to each selector
- A live conversion result fetched from a public CDN

The project is intended as a small demo or learning resource. No server or build tools are required — simply open `currency.html` in your browser.

## Files

- `currency.html` — Main HTML file that contains the UI markup and links the scripts and stylesheet.
- `currency.css` — Styling for the UI.
- `allcountry.js` — A mapping object (`countryList`) that maps three-letter currency codes (ISO 4217) to two-letter country codes used for flag images.
- `currency.js` — Main JavaScript logic that populates dropdowns, updates flags, fetches rates, and displays results.

## How it works (internals)

1. `allcountry.js` defines `countryList`, an object mapping currency code → country code (e.g. `USD: "US"`).
2. On page load, `currency.js`:
   - Finds the `<select>` elements and populates them with currency codes from `countryList`.
   - Sets default selections (From: `USD`, To: `INR`).
   - Adds change listeners to update the flag image next to each selector.
3. When the user clicks the `Get Exchange Rate` button, the script constructs a URL against the CDN:

```
https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/{from}/{to}.json
```

where `{from}` and `{to}` are lowercase currency codes (e.g. `usd`, `inr`). The JSON returned contains the conversion rate used to compute the final converted amount.

Flags are loaded from https://flagsapi.com using the two-letter country code from `countryList`.

## Usage

1. Open `currency.html` in any modern browser (no server required).
2. Enter an amount in the input field.
3. Choose a `From` currency and a `To` currency.
4. Click `Get Exchange Rate` to fetch a live rate and show the converted amount.

Notes:
- The converter uses a public CDN for currency rates. If a currency pair is not available, the UI will show: "This currency pair is not available in the API.".
- Amounts are validated: empty or non-positive values default to `1`.

## Development

No build step is required. Suggested steps when editing or extending the project:

1. Open the project folder in your editor.
2. Edit `currency.css` to change styles, `currency.html` to change markup, or `currency.js` to modify behavior.
3. When adding or removing currency codes, edit `allcountry.js` accordingly.

Local testing (Windows PowerShell):

```powershell
# Open the HTML file with the default browser (Windows)
Start-Process .\currency.html
```

Optional: Run a local static server (useful for testing fetch/CORS behavior with some browsers):

```powershell
# If you have Python 3 installed
python -m http.server 8000
# then open http://localhost:8000/currency.html
```

## Troubleshooting & Tips

- CORS / Fetch fails: If the browser blocks the CDN request due to CORS or other network restrictions, run a local server (see Development section) and try again. If issues persist, test the API URL directly in the browser.
- Flag images broken: `allcountry.js` maps to two-letter country codes used by flagsapi.com. If a currency does not map cleanly to a single country (e.g., EUR), the flag URL might not exist. You can change the mapping for that currency in `allcountry.js`.
- Missing currency codes: The `countryList` object defines which currencies are available in the UI. If a currency isn't present, add it to `allcountry.js` using the pattern: `XXX: "YY"` where `XXX` is the ISO 4217 code and `YY` is the ISO 3166-1 alpha-2 country code.

## Security & Data

- This project calls a third-party CDN for exchange rates. Do not rely on it for production financial calculations. Rates are provided "as-is" by the CDN.
- No user data is sent to a server other than the CDN used to fetch rates and the flag images.

## Extending the project (ideas)

- Add caching to avoid repeated fetches for the same currency pair.
- Add historical rates or conversion date selection.
- Support rounding modes and precision selection.
- Replace flags API with inline SVGs or a local assets folder to remove external dependencies.

## License

This project contains example/demo code. No license file is included — if you want to publish it, add a LICENSE (MIT or similar) to state reuse terms.

---

If you'd like, I can also:

- Add a small demo GIF/screenshots into the README.
- Add a basic `package.json` and a tiny dev server script.
- Improve accessibility (labels, aria attributes) in `currency.html`.

Tell me which of these you'd like next.