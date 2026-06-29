# @wzo/eslint-config

> Shared ESLint flat config for `@wzo` projects — [@antfu/eslint-config](https://github.com/antfu/eslint-config)
> with our house style (4-space indent, single quotes, no semicolons) plus a few rule and Vue-template tweaks.

## Install

```bash
pnpm add -D @wzo/eslint-config eslint
```

## Usage

`eslint.config.js`:

```js
import defineConfig from '@wzo/eslint-config'

export default defineConfig()
```

`defineConfig` takes the exact same arguments as `antfu(...)` — an options object
followed by any number of extra flat-config objects:

```js
import defineConfig from '@wzo/eslint-config'

export default defineConfig(
    { vue: true, ignores: ['**/.nuxt/**', '**/.output/**'] },
    { rules: { 'no-console': 'off' } },
)
```

All options (`vue`, `react`, `typescript`, `formatters`, `unocss`, …) and every
named export (`GLOB_*`, `combine`, `parserPlain`, …) are re-exported from antfu
unchanged — see the [antfu/eslint-config docs](https://github.com/antfu/eslint-config)
for the full reference.

## Extending other configs

Append any third-party flat config — extra arguments are merged after ours:

```ts
import defineConfig from '@wzo/eslint-config'
import somePlugin from 'eslint-plugin-xxx'

export default defineConfig(
    { vue: true },
    somePlugin.configs.recommended,
    { rules: { 'no-console': 'off' } },
)
```

Inherit a legacy `.eslintrc` `extends` via `@eslint/eslintrc` (`pnpm add -D @eslint/eslintrc`):

```ts
import { FlatCompat } from '@eslint/eslintrc'
import defineConfig from '@wzo/eslint-config'

const compat = new FlatCompat()

export default defineConfig(
    {},
    ...compat.config({ extends: ['eslint:recommended'] }),
)
```

`defineConfig()` returns antfu's `FlatConfigComposer`, so you can chain
`.prepend()` / `.append()` / `.override()` / `.renamePlugins()` / `.removeRules()`:

```ts
import defineConfig from '@wzo/eslint-config'

export default defineConfig({ vue: true })
    .override('antfu/stylistic/rules', {
        rules: { 'style/generator-star-spacing': ['error', { after: true, before: false }] },
    })
    .removeRules('no-console')
```

Run `npx eslint --inspect-config` to see every named config block and its rules.
Note antfu renames plugin prefixes, so inline disables use the new names —
`ts/*`, `style/*`, `node/*`, `yaml/*` (not `@typescript-eslint/*` etc.).

## House defaults

Everything follows antfu except these baked-in differences:

- Stylistic: 4-space indent, single quotes, no semicolons; `lessOpinionated`, `typescript: true`
- `no-console`: warn (allows `console.error` / `console.warn`)
- `curly` / `style/brace-style`: allow single-line bodies
- `yaml/indent`: off
- Vue template tweaks (4-space `html-indent`, closing bracket on same line, `no-multiple-template-root` off)

## Releasing

Maintainers only. Publishing runs in GitHub Actions via npm
[trusted publishing (OIDC)](https://docs.npmjs.com/trusted-publishers) — no npm token required.

```bash
pnpm release   # changelogen bumps the version, creates the tag, and pushes
```

Pushing a `v*` tag triggers [release.yml](.github/workflows/release.yml), which
upgrades npm (OIDC needs npm ≥ 11.5.1), then `pnpm publish` — provenance is
attached automatically. `prepublishOnly` rebuilds `dist` before publish.

## License

[MIT](./LICENSE) © 2026 nowo
