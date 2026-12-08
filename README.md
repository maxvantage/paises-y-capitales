# Países y capitales

A study app for the 35 countries of the Americas (North, Central and South America and the Caribbean), plus Puerto Rico and Spain: see a country highlighted on a blank map and name the country and its capital. Names are in Spanish, with English shown too; typed answers are accepted in either language.

**Live:** https://maxvantage.github.io/paises-y-capitales/

- **Tarjetas** – flashcards. The front shows the country on a blank regional map; flip for the name, capital and a star on the map. "Otra vez" brings a card back a few cards later.
- **Prueba** – quiz. Name the country, then its capital, by picking from four choices or typing (accents optional; it shows the correct spelling).
- **Repasar** – an answer sheet with every country, its capital and map.

Works on phones and computers; nothing to install, no accounts, no tracking. Progress like best streak is saved only in the browser.

## Notes on the answers

- **Bolivia** has two capitals: Sucre (official) and La Paz (seat of government). Either is accepted.
- **Puerto Rico** is a U.S. territory, included because Spanish is spoken there. Other territories (such as Greenland) are not included.
- **Spain** is included for Spanish class, shown on its own map of the Iberian Peninsula.

## Files

- `index.html` – the whole app (uses d3 and topojson-client from public CDNs).
- `data.js` – country borders. When you change it, bump `data.js?v=` in `index.html` so browsers fetch the new copy.
- `tools/build-map-data.mjs` – rebuilds `data.js`.

Map data: [Natural Earth](https://www.naturalearthdata.com/) (public domain), via [world-atlas](https://github.com/topojson/world-atlas).

## License

MIT. See `LICENSE`. Map data is public domain (Natural Earth).
