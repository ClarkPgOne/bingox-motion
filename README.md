# BingoX Motion

An open-source collection of 680 interactive CSS animations in 36 categories, built with [BingoX](https://github.com/ClarkPgOne/bingox). Explore the bilingual gallery, change timing and colors, then copy an example or download it as a TypeScript component.

Select **Next set** in **Featured** to browse 24 examples grouped by use case. Each set shows six animations for landing pages, editing tools, travel, or audio.

## Animated icons

Choose **Animated icons** or open `/?category=icon` to browse 200 icons in 13 categories. Try [Quick Menu](src/effects/icon-quick-fan.tsx), [Mirror Draw](src/effects/icon-mirror-draw.tsx), or [Windshield Wiper](src/effects/icon-windshield-wipe.tsx).

Pick a size from 16 to 48 px, adjust the animation, and share the link. Copied and downloaded TSX components include the shared icon styles.

## Run the gallery

Use Node.js 22.18 or later and npm. The local BingoX 1.7 runtime and matching Vite plugin are included in `vendor/`.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. Add `#shimmer` to open the [shimmer example](src/effects/shimmer.tsx) directly. For an example using [BingoX UI](https://github.com/ClarkPgOne/bingox-ui), install the UI archive bundled with the gallery in the destination app.

```sh
npm install ./public/bingox-ui-0.1.0.tgz
```

Use the same BingoX runtime in both projects.

## Project layout

- [catalog.json](catalog.json) lists the included effects, tags, controls and defaults.
- [src/effects](src/effects) contains one TSX implementation per scene.
- [src/motion](src/motion) contains the player, timing logic and rendering adapters.
- [src/source.ts](src/source.ts) assembles a standalone component for the current settings.
- [src/i18n](src/i18n) contains gallery text and English scene descriptions.

## Checks

```sh
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:browser
```

The catalog tests compile the standalone exports. Browser tests exercise the gallery and downloads. To contribute a CSS example, run `npm run add:effect -- glow-dot loading "<Chinese title>"` with the Chinese title of your example. Finish the scene and both translations, then run the checks.

## License

[MIT](LICENSE). The bundled dependencies retain their own licenses.

Of the 200 icons, 56 use original artwork and 144 adapt SVG paths from Lucide. Keep the [Lucide and Feather notices](public/lucide-LICENSE.txt) with those paths. Standalone exports include the applicable notices.
