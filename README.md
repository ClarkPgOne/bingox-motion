# BingoX Motion

[Motion](https://motion.bingox.tech/) · [Icons](https://icons.bingox.tech/) · [BingoX](https://bingox.tech/) · [BingoX UI](https://ui.bingox.tech/)

These addresses are reserved for the full gallery and its icon collection. Public launch is pending.

Explore **1,200 interactive CSS animations across 36 categories**, built with [BingoX](https://github.com/ClarkPgOne/bingox). Search by name, tag, or component in English or Simplified Chinese. Adjust the timing and colors, then copy the source or download a standalone TSX component with your settings.

## Animated icons

Choose **Animated icons** or open `/?category=icon` to browse 200 icons in 13 categories. Try [Quick Menu](src/effects/icon-quick-fan.tsx), [Mirror Draw](src/effects/icon-mirror-draw.tsx), or [Windshield Wiper](src/effects/icon-windshield-wipe.tsx).

Pick a size from 16 to 48 px, adjust the animation, and share the link. Copied and downloaded TSX components include the shared icon styles.

## Run the gallery

Use Node.js 22.18 or later and npm. The repository includes the BingoX 1.7 runtime and matching Vite plugin in `vendor/`.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Append `#shimmer` to jump to the [Shimmer example](src/effects/shimmer.tsx).

## Use an example in your app

The gallery installs its dependencies with `npm ci`. If you copy an example marked **BingoX UI** into another project, copy [the bundled UI archive](public/bingox-ui-0.1.0.tgz) to that project's `public/` directory and run this command from the project root.

```sh
npm install ./public/bingox-ui-0.1.0.tgz
```

Make sure the app and [BingoX UI](https://github.com/ClarkPgOne/bingox-ui) share one instance of the BingoX runtime.

## Project layout

| Path | Contents |
| --- | --- |
| [catalog.json](catalog.json) | Animation metadata, tags, controls, and defaults |
| [src/effects](src/effects) | One TSX implementation per scene |
| [src/motion](src/motion) | Player, timing logic, and rendering adapters |
| [src/source.ts](src/source.ts) | Code that assembles a standalone component from the current settings |
| [src/i18n](src/i18n) | Gallery text and English scene descriptions |

## Contribute an animation

Choose an unused ID, a category, and a title. For example, scaffold a loading effect with the following command.

```sh
npm run add:effect -- glow-dot loading "Glowing Dot"
```

Complete `src/effects/glow-dot.tsx`. In `catalog.json`, replace the placeholder title and description with Simplified Chinese text and set `english` to the English title. Add the English description to `src/i18n/descriptions.json`, then run the checks.

## Checks

```sh
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:browser
```

Catalog tests compile the standalone exports. Browser tests exercise the gallery and downloads. Skip the browser installation step if the matching Playwright browsers are already installed.

## License

[MIT](LICENSE). Bundled dependencies retain their own licenses.

Of the 200 icons, 56 use original artwork and 144 adapt SVG paths from Lucide. Keep the [Lucide and Feather notices](public/lucide-LICENSE.txt) with those paths. Standalone exports include the applicable notices.
