# eslint-config-standart-partyk

An ESLint flat config based on the rules of [JavaScript Standard Style](https://standardjs.com/) with these main differences: 4 space indentation, required semicolons and multiline trailing commas.

Version 3.x is for ESLint `^9.22.0 || ^10.0.0` and Node `^20.19.0 || ^22.13.0 || >=24`. ESLint 10 is the primary target. Projects on ESLint 8 or Node 18 should stay on 2.x.

## Install

```
npm install --save-dev eslint eslint-config-standart-partyk
```

For Vue add `eslint-plugin-vue@^10`.

While 3.x is in beta, install `eslint-config-standart-partyk@next`.

## Usage

`eslint.config.js`:

```js
const partyk = require('eslint-config-standart-partyk');

module.exports = [
    {ignores: ['dist/**', 'temp/**']},
    ...partyk,
];
```

| Export | Content |
|---|---|
| `eslint-config-standart-partyk` | base config for JavaScript, `browser` and `jquery` globals |
| `eslint-config-standart-partyk/vue` | `flat/essential` of `eslint-plugin-vue` and style adjustments, for `.vue` files |
| `eslint-config-standart-partyk/jsx` | optional `@stylistic/jsx-*` rules for `.jsx` and `.tsx` files |
| `eslint-config-standart-partyk/react` | optional React support: `/jsx` and `react/*` rules, for `.jsx` and `.tsx` files |

### Vue

```js
const partyk = require('eslint-config-standart-partyk');
const vue = require('eslint-config-standart-partyk/vue');

module.exports = [
    {ignores: ['dist/**', 'temp/**']},
    ...partyk,
    ...vue,
];
```

### CommonJS and Node files

Node globals are not enabled by default. Without them `require`, `module`, `process` or `__dirname` report `no-undef`. Enable them for the files that run in Node:

```js
const globals = require('globals');
const partyk = require('eslint-config-standart-partyk');

module.exports = [
    ...partyk,
    {
        files: ['eslint.config.js', 'webpack/**/*.js', '**/*.cjs'],
        languageOptions: {sourceType: 'commonjs', globals: globals.node},
    },
];
```

Install `globals` in the project (`npm install --save-dev globals`).

### JSX without React

```js
const partyk = require('eslint-config-standart-partyk');
const jsx = require('eslint-config-standart-partyk/jsx');

module.exports = [...partyk, ...jsx];
```

Use ESLint 10. ESLint 9 does not track references in JSX, so without `/react` components used only in JSX report `no-unused-vars` and undefined components are not reported.

`.tsx` files need a TypeScript parser configured in the project.

### React

React is off unless you add the `/react` export, which includes `/jsx`.

```
npm install --save-dev eslint-plugin-react@^7.37.5 @eslint/compat@^2.1.1
```

`eslint-plugin-react` 7 does not declare ESLint 10, so with ESLint 10 add this to the project's `package.json` before installing:

```json
{
    "overrides": {
        "eslint-plugin-react": {"eslint": "$eslint"}
    }
}
```

```js
const partyk = require('eslint-config-standart-partyk');
const react = require('eslint-config-standart-partyk/react');

module.exports = [...partyk, ...react];
```

- The React version is set to `17`, as in 2.x. Override it with `{settings: {react: {version: 'detect'}}}`.
- For JSX in `.js` files, apply the configs to them too: `...react.map((config) => ({...config, files: ['**/*.{js,jsx}']}))`.
- With ESLint 10 an undefined component is reported twice (`no-undef` and `react/jsx-no-undef`).
- Rules of hooks are not included (2.x did not have them).

## Migration from 2.x

1. Replace `.eslintrc` and `.eslintignore` with `eslint.config.js`; ignored paths go to `{ignores: [...]}`.
2. Remove `parser: '@babel/eslint-parser'` (or `babel-eslint`). The default parser `espree` is used. `.babelrc` stays if the build needs it. Non-standard syntax and `import`/`export` inside blocks no longer parse.
3. Rename overridden rules, otherwise the old and the new rule run side by side. Delete overrides equal to this package.
4. Enable Node globals where needed (see above).
5. `/* eslint-env */` comments are an error in ESLint 10. Use `/* global */` or `languageOptions.globals`.
6. Webpack: use `eslint-webpack-plugin@6` and remove `configType: 'eslintrc'`.
7. ESLint now reports unused `eslint-disable` comments as warnings.

### Renamed rules

| 2.x | 3.x |
|---|---|
| `array-bracket-spacing`, `arrow-spacing`, `block-spacing`, `brace-style`, `comma-dangle`, `comma-spacing`, `comma-style`, `computed-property-spacing`, `dot-location`, `eol-last`, `generator-star-spacing`, `indent`, `key-spacing`, `keyword-spacing`, `lines-between-class-members`, `multiline-ternary`, `new-parens`, `no-extra-parens`, `no-floating-decimal`, `no-mixed-operators`, `no-mixed-spaces-and-tabs`, `no-multi-spaces`, `no-multiple-empty-lines`, `no-tabs`, `no-trailing-spaces`, `no-whitespace-before-property`, `object-curly-newline`, `object-curly-spacing`, `object-property-newline`, `operator-linebreak`, `padded-blocks`, `quote-props`, `quotes`, `rest-spread-spacing`, `semi`, `semi-spacing`, `space-before-blocks`, `space-before-function-paren`, `space-in-parens`, `space-infix-ops`, `space-unary-ops`, `spaced-comment`, `template-curly-spacing`, `template-tag-spacing`, `wrap-iife`, `yield-star-spacing` | `@stylistic/` + the same name |
| `func-call-spacing` | `@stylistic/function-call-spacing` |
| `no-new-object` | `no-object-constructor` |
| `no-new-symbol` | `no-new-native-nonconstructor` |
| `import/*` | `import-x/*` |
| `jsx-quotes`, `react/jsx-*` (formatting) | `@stylistic/jsx-*` |
| other `react/*` | the same name, in the `/react` export |
| `react/jsx-indent` | `@stylistic/indent` |
| `react/jsx-props-no-multi-spaces` | `@stylistic/no-multi-spaces` |

`quotes` option `allowTemplateLiterals: true` is written as `allowTemplateLiterals: 'always'`.

## Development

```
npm install
npm test
```

The tests compare messages for `test/fixtures` with those recorded from 2.1.1 (`test/reference`). Intended differences are listed in `test/differences.js`. How to record the reference again is described in `test/reference/record-old.js`.
