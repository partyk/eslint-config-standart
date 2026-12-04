# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

`eslint-config-standart-partyk`, a shareable ESLint config published to npm. The repo is `eslint-config-standart`; "standart" is the published name, not a typo to fix. `eslint-config-standart` without `-partyk` on npm is someone else's package.

`master` holds 2.x (eslintrc, ESLint 8). `develop/3.x` holds 3.x, a flat config for ESLint 9/10, specified in `ZADANI-v3.md` (Czech). The spec is the source of truth for 3.x, including its working rules: no commit, push, tag or `npm publish` without an instruction, and change nothing outside this repo.

## Commands

```bash
npm install
npm test                                                    # all tests (ESLint 10)
node --test --test-name-pattern='hlášky' test/config.test.js  # a single test
```

There is no build or lint script. To check ESLint 9, copy the package and `test/` outside the repo, run `npm i -D eslint@9.39.5` there, then `npm test`.

## Architecture (3.x)

- `index.js` (base), `vue.js`, `jsx.js` and `react.js` (opt-in, includes `jsx.js`; wraps `eslint-plugin-react` with `fixupPluginRules` for ESLint 10) each export an array of flat configs. Rules are written out by hand, not derived at runtime, and nothing beyond the 2.1.1 rules is added.
- `vue.js` restricts `eslint-plugin-vue`'s `flat/essential` rules to `*.vue`, because the preset itself applies them to all files.
- Node globals are deliberately absent from the base; projects enable them per file.

## How the tests work

The requirement is parity with the effective 2.1.1 config as used by the `webpack5` project: same rules, severities and options.

- `test/reference/*.json` are recordings from the old toolchain: effective rules and messages for `test/fixtures`. Never edit them by hand.
- After changing fixtures, record again with `test/reference/record-old.js` from a directory outside the repo that has the old toolchain (see the header of that file and step 1 of the spec). The old parser reads everything as a module, so sloppy-mode syntax cannot be a fixture.
- `test/differences.js` holds the rule renaming and every intended deviation. A new deviation goes there and into `CHANGELOG.md`.

## Consumers and releases

- Consumer projects often repeat these rules in their own config, and some run ESLint inside webpack, where a new `error` breaks the build: prefer `warn` for new or stricter rules.
- Some consumers depend on an unpinned git URL, so pushing to `master` reaches them like a release.
- Only the files listed in `files` of `package.json` are published (plus README and `package.json`); check with `npm pack --dry-run`.
- 3.x betas are published by the user with the `next` tag.

## Conventions

- Working tree files use CRLF (`core.autocrlf=true`; LF in the index).
- README and CHANGELOG are in English; test names and code comments are in Czech.
