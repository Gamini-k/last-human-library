# The Last Human Library

## Run locally

```sh
npm install
npm run dev
```

The GitHub Pages deployment builds the static site with:

```sh
node build-wasm.mjs
```

The workflow publishes `dist/` on pushes to `main`. For this repository, the
public website URL is `https://gamini-k.github.io/last-human-library/` after
GitHub Pages is enabled with **GitHub Actions** as the deployment source.

Photos are Unsplash placeholders (hotlinked); replace them with local files in
`public/` if the site needs to work offline.
