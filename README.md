# Fibre Morte preview

GitHub Pages serves the checked-in `fibre-morte/` directory as the root of fibermorte.com through the static Pages workflow. The preview is public and unlisted. Use relative paths so it can move to its own domain. Keep internal documents out of this repository.

Run as the root of fibermorte.com through the static Pages workflow after `npm ci`.

```sh
npm run build
npm test
python3 -m http.server 54873 --bind 127.0.0.1 --directory fibre-morte
```

Visit [the local preview](http://127.0.0.1:54873/). Run `npx playwright test ui-tests/fibre-morte.spec.ts` in a second terminal. Edit the pieces and views in `src/fibre-morte/catalog.ts` and the page layouts in `src/fibre-morte/render.ts`. The build generates the collection, individual HTML pages, marked OFFSET back image and both scripts. Commit those outputs alongside source changes. The collection stylesheet and Fit Studio HTML shell are hand maintained.

Keep the public launch, limited edition and six untested concepts distinct. The four illustrated sizes per launch piece are AI studies. All nine sizes use the same price. The two hoodie charts run locally. Remembering measurements is optional and uses session storage. Links contain only a cut or a view index.

The charts are fictional. Validate physical samples for each garment and size before replacing the demo. The tee needs independent measurements. Review exchange terms before opening orders. This preview has no checkout and processes measurements in the browser.
