# kin.dog

See how big a dog really is. Pick a breed and it is drawn to scale beside a person, a door and a sofa.

A design project by Derek Siriboe, [Enchiridion](https://enchiridion.studio). It is a prototype with five breeds.

## Run

```
npm install
npm run dev      # local preview
npm run build    # static site in dist/
npm run check    # type check
```

## Layout

- `src/pages/index.astro`: the page shell, meta tags and fonts.
- `src/breeds/scene.html`: markup and the traced outlines (inline SVG).
- `src/breeds/scene.js`: breed data, scale, camera, search, compare.
- `src/breeds/scene.css`: styles.
- `public/`: favicon and share image.

## Data

Heights come from the FCI breed standards, apart from the Chihuahua, whose standard sets weight only. Sources are listed in the About panel on the site. The outlines are generated illustrations and have not been checked against the standards.

## Deploy

Static output. Build command `npm run build`, output directory `dist`.
