# Changelog

## 3.0.0-beta.0

### Breaking changes

- Flat config. Requires ESLint `^9.22.0 || ^10.0.0` and Node `^20.19.0 || ^22.13.0 || >=24`.
- Own list of rules, no dependency on `eslint-config-standard` and `eslint-config-standard-jsx`.
- Formatting rules moved to `@stylistic/*`, `import/*` to `import-x/*`. See the renaming table in README.
- The default parser `espree` replaces `babel-eslint`, which was set but not installed.
- Node globals are not enabled. 2.x enabled them through `eslint-config-standard`.
- `object-curly-spacing` is plain `never`; the `objectsInObjects` option is gone, so `{b: {c: 1}}` is correct.
- React is off by default. JSX formatting rules are in the optional export `/jsx`, `react/*` rules in the optional export `/react`; Vue rules are in `/vue`.
- Dependencies removed: `@babel/eslint-parser`, `eslint-config-prettier`, `eslint-config-standard`, `eslint-config-standard-jsx`, `eslint-plugin-import`, `eslint-plugin-node`, `eslint-plugin-react`.

### Changed behaviour

- `@stylistic/jsx-indent-props` expects 4 spaces. 2.x expected 2, which contradicted `indent`.
- `react/jsx-indent` (2 spaces) is replaced by `@stylistic/indent` (4 spaces).
- `react/jsx-props-no-multi-spaces` is replaced by `@stylistic/no-multi-spaces`, which does not report empty lines between props.
- Without `/react`, `import React` used only for JSX reports `no-unused-vars`; on ESLint 9 so do components used only in JSX.
- `@stylistic/indent` also reports some lines indented by a mix of tabs and spaces.
- Unused `eslint-disable` comments are reported (ESLint default).
- `comma-dangle` ignores `import()` and import attributes, as in 2.x.
