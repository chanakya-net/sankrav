# Sankrav website

Azure Static Web Apps publishes only the prebuilt `website/` folder on a push to main. The historical files at the repository root are outside the deployment.

Edit the copy in `website-src/products.mjs`, the HTML templates in `website-src/build.mjs`, the product map in `website-src/blueprint.mjs`, or the styles and browser assets in `website/`. Run the generator after changing styles or scripts so the asset version URLs are refreshed. Include generated pages with any source change.

From the repository root, run

```sh
node website-src/build.mjs
python3 -m http.server 4175 --bind 127.0.0.1 --directory website
```

With Playwright and its browser binaries installed, check the six pages from another terminal.

```sh
node website-src/check.cjs
ENGINE=webkit node website-src/check.cjs
```

Set BASE_URL to a deployed root URL including its trailing slash to run the same checks against Azure. Product tours use illustrative data. Contact links open the visitor's mail client.
