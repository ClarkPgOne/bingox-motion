# BingoX Motion

An open-source collection of 1,000 interactive CSS animations in 23 categories, built with [BingoX](https://github.com/ClarkPgOne/bingox). Explore the bilingual gallery, change timing and colors, then copy an example or download it as a TypeScript component.

BingoX Motion 公开版收录 23 个分类、1,000 个独立场景。可以按中英文名称、标签和组件搜索，在线调整参数，再复制或下载 TSX 源码。

## Run the gallery · 本地预览

Use Node.js 22.18 or later and npm. The local BingoX 1.7 runtime and matching Vite plugin are included in `vendor/`.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. Add `#shimmer` to open the [shimmer example](src/effects/shimmer.tsx) directly. For an example using [BingoX UI](https://github.com/ClarkPgOne/bingox-ui), install the UI archive bundled with the gallery in the destination app.

```sh
npm install ./public/bingox-ui-0.1.0.tgz
```

展示页使用与示例匹配的 UI 安装包。运行本站只需执行 `npm ci`。复制带有 UI 标识的示例到其他项目时，请同时复制上面的安装包，使用同一份 BingoX 运行时。

## Project layout · 项目结构

- [catalog.json](catalog.json) lists the included effects, tags, controls and defaults.
- [src/effects](src/effects) contains one TSX implementation per scene.
- [src/motion](src/motion) contains the player, timing logic and rendering adapters.
- [src/source.ts](src/source.ts) assembles a standalone component for the current settings.
- [src/i18n](src/i18n) contains gallery text and English scene descriptions.

## Checks · 检查

```sh
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:browser
```

The catalog tests compile the standalone exports. Browser tests exercise the gallery and downloads. To contribute a CSS example, run `npm run add:effect -- glow-dot loading 呼吸光点`, finish the scene and both translations, then run the checks.

## License

[MIT](LICENSE). The bundled dependencies retain their own licenses.
