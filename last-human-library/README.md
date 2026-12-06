# The Last Human Library

## Run locally

```sh
npm install
npm run dev
```

The Vercel deployment builds the static site with:

```sh
node build-wasm.mjs
```

Import this repository into Vercel and set the project root directory to
`last-human-library`. The included `vercel.json` configures the build and
publishes `dist/`. Vercel will assign the public URL after deployment.

Photos are Unsplash placeholders (hotlinked); replace them with local files in
`public/` if the site needs to work offline.
