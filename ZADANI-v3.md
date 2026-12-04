# Zadání: `eslint-config-standart-partyk` 3.x (flat config, ESLint 9 a vyšší)

Sepsáno 2026-12-03. Verze balíčků a naměřené výsledky platí k tomuto dni.

## Cíl

Vydat verzi 3.x jako vlastní flat config bez závislosti na `eslint-config-standard` a `eslint-config-standard-jsx` (obě skončily u ESLint 8). Pravidla, ze kterých vycházejí moje projekty, musí zůstat zachovaná: stejná pravidla, stejná závažnost, stejné volby.

## Výchozí stav

- `master` = `68293aa` = publikovaná 2.1.1. `index.js` je eslintrc config: `extends: ['standard', 'standard-jsx']` + vlastní pravidla.
- Mrtvé položky: `parser: 'babel-eslint'` (projekty ho přepisují), `eslint-plugin-node`, `eslint-config-prettier` (nejsou v `extends`).
- Referenční konzument: `/home/partyk/projects/webpack5` (větev `main`; `.eslintrc`, `webpack/.eslintrc`). **Jen číst, neupravovat.**
- Konzumenti s přesným pinem nebo `^2` na 3.x sami nepřejdou. `arome` a `vitalion` míří na git commit `68293aa`.

## Požadavky

### Kompatibilita
- `peerDependencies`: `eslint: ^9.22.0 || ^10.0.0`; `eslint-plugin-vue: ^10` jako volitelná (`peerDependenciesMeta`).
- `engines.node`: `^20.19.0 || ^22.13.0 || >=24` (vyžaduje `eslint-plugin-n` 18 a ESLint 10). Projekty na Node 18 zůstávají na 2.x.
- Ověřit na ESLint 10.16.0 i 9.39.5. Pozor: npm u 9.39.5 hlásí, že už není podporovaná; hlavní cíl je 10.
- CommonJS balíček.

### Struktura
| Soubor | Export | Obsah |
|---|---|---|
| `index.js` | `eslint-config-standart-partyk` | pole flat configů, základ pro JS |
| `vue.js` | `.../vue` | `flat/essential` z `eslint-plugin-vue` + moje `vue/*` úpravy |
| `jsx.js` | `.../jsx` | volitelné `@stylistic/jsx-*` pro `**/*.{jsx,tsx}` |

- `package.json`: `exports`, `files` (do npm balíčku nesmí toto zadání, testy ani `.idea`).

### Závislosti
- `dependencies`: `@stylistic/eslint-plugin`, `eslint-plugin-n`, `eslint-plugin-promise`, `eslint-plugin-import-x`, `globals`.
  Vyzkoušené verze: `@stylistic/eslint-plugin` 5.10.0, `eslint-plugin-n` 18, `eslint-plugin-promise` 7, `eslint-plugin-import-x` 4, `globals` 17, `eslint-plugin-vue` 10.13.0, `vue-eslint-parser` 10.5.1. `@stylistic` 6 jsem nezkoušel.
- Odstranit: `eslint-config-standard`, `eslint-config-standard-jsx`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-node`, `eslint-plugin-react`, `@babel/eslint-parser`.
- Parser nechat výchozí (`espree`). `@babel/eslint-parser` 7 ESLint 10 nedeklaruje, 8 vyžaduje Babel 8.

### languageOptions
- `ecmaVersion: 'latest'`, `sourceType: 'module'`.
- Globals: `browser` a `jquery` (jako 2.1.1). Node globals do základu nepřidávat; projekt si je zapne pro své soubory. V README ukázat příklad pro CommonJS a Node soubory.

### Pravidla
- Zdroj pravdy je účinná konfigurace 2.1.1 (příloha A + referenční snímek z kroku 1). Při rozporu platí snímek.
- Pravidla vypsat ručně a čitelně v souborech, negenerovat za běhu.
- Nepřidávat `js.configs.recommended` ani jiná pravidla navíc.
- Mapování: formátovací core → `@stylistic/*`; `func-call-spacing` → `@stylistic/function-call-spacing`; `import/*` → `import-x/*`; `no-new-object` → `no-object-constructor`; `no-new-symbol` → `no-new-native-nonconstructor`.
- `@stylistic/quotes`: `allowTemplateLiterals: true` → `'always'`.
- `jsx-indent` a `jsx-props-no-multi-spaces` jsou v `@stylistic` zastaralé; v `jsx.js` je nahradit (`indent`, `no-multi-spaces`).
- `react/*` pravidla z `eslint-plugin-react` vypustit (21 pravidel, v projektech nejsou `.jsx`/`.tsx`). Uvést v CHANGELOG. `react/jsx-uses-vars`, `jsx-uses-react` a `jsx-no-undef` by měl nahradit ESLint 10 sám; ověřit testem.
- `object-curly-spacing`: 2.1.1 má `{objectsInObjects: true}`, ale `webpack5` ho přepisuje na čisté `'never'`. Do 3.x dát čisté `'never'` (je tak v příloze A).

### Vue (`vue.js`)
```js
'vue/no-reserved-component-names': 'off',
'vue/multi-word-component-names': 'off',
'vue/script-indent': ['warn', 4, {baseIndent: 0, switchCase: 1}],
'vue/html-indent': ['warn', 4, {attribute: 2}],
```
Ve staré konfiguraci běží v `.vue` zároveň `indent` i `vue/script-indent`. Zachovat; vypnout jen tehdy, když testy ukážou konflikt (v prototypu byl `indent` pro `.vue` vypnutý).

## Postup

1. **Referenční snímek, před jakoukoli změnou.** V dočasném adresáři mimo repo nainstalovat `eslint@8.57.1`, `eslint-config-standart-partyk@2.1.1`, `eslint-plugin-vue@10.13.0`, `vue-eslint-parser`, `@babel/eslint-parser`, `@babel/core`, `@babel/preset-env`; použít kopii `.eslintrc` a `.babelrc` z `webpack5`. Uložit `--print-config` pro `.js` a `.vue`.
2. **Testovací soubory** (`test/fixtures/`) se záměrnými porušeními pro každé pravidlo s vlastními volbami a pro vzorek ostatních, plus správné příklady. Zaznamenat hlášky staré konfigurace jako očekávaný výstup.
3. Napsat `index.js`, `vue.js`, `jsx.js`, upravit `package.json`.
4. `npm test`: porovná hlášky nové konfigurace s očekávanými (soubor, řádek, pravidlo po přemapování, závažnost) a zkontroluje, že každé pravidlo ze snímku v nové konfiguraci existuje nebo je v seznamu záměrně vypuštěných.
5. Pilot: kopie `webpack5` v dočasném adresáři, instalace balíčku z `npm pack`, `eslint.config.js`, `eslint-webpack-plugin@6`, `npm run build`.
6. README (instalace, příklady configu, migrace z 2.x) a CHANGELOG.
7. Verze `3.0.0-beta.0`. Publikaci udělám sám s tagem `next`.

## Migrační poznámky do README
- `.eslintrc` a `.eslintignore` nahradit za `eslint.config.js`.
- Přepisy v projektech přejmenovat (`indent` → `@stylistic/indent` atd.), jinak poběží dvě pravidla vedle sebe. Přepisy shodné s balíčkem smazat. Přiložit tabulku přejmenování.
- `/* eslint-env */` je v ESLint 10 chyba.
- `eslint-webpack-plugin` 6.

```js
const partyk = require('eslint-config-standart-partyk');
const vue = require('eslint-config-standart-partyk/vue');

module.exports = [
    {ignores: ['dist/**', 'temp/**']},
    ...partyk,
    ...vue,
];
```

## Co už je ověřené (prototyp)

Prototyp = pravidla z přílohy A, `espree`, browser **i node** globals, `indent` v `.vue` vypnutý.

| Korpus | ESLint 8 + 2.1.1 | Prototyp na ESLint 10 | Shodné |
|---|---|---|---|
| `webpack5` (`src`, `webpack`) | 28 | 29 | 28 |
| JS a Vue z `prijimacky` (584 souborů) | 56 | 59 | 56 |

- ESLint 9.39.5 dal na druhém korpusu stejných 59 hlášek jako ESLint 10.
- Navíc proti staré: 1× nepoužitý `eslint-disable`; 2× `comma-dangle` u víceřádkového `import()` (doladit volbu tak, aby odpovídala staré); 1× `vue/require-valid-default-prop` (příčina rozdílu nezjištěná).
- Shoda neověřuje pravidla, která v korpusu nikdo neporušuje. Proto kroky 2 a 4.
- Webpack build s ESLint 10 ověřený není.
- `neostandard` jako základ zamítnutý: chyběla by část mých pravidel (`import/*`, `dot-notation` aj.).

## Pravidla práce
- Pracovat v nové větvi `develop/3.x` z `master`.
- Žádný commit, push, tag ani `npm publish` bez mého pokynu.
- Mimo tento repozitář nic neměnit; zkoušet v dočasném adresáři.
- Když pravidlo nejde zachovat 1:1, napsat to a navrhnout náhradu, netiše nevypouštět.

## Příloha A: pravidla prototypu

Účinná konfigurace `webpack5` pro `.js` (2.1.1 + přepisy projektu), přemapovaná na nové názvy. `react/*` bez náhrady v `@stylistic` už v seznamu nejsou. `@stylistic/jsx-*` patří do `jsx.js`.

```js
rules: {
    "@stylistic/comma-dangle": ["warn",{"arrays":"always-multiline","objects":"always-multiline","imports":"always-multiline","exports":"always-multiline","functions":"always-multiline"}],
    "@stylistic/indent": ["warn",4,{"SwitchCase":1,"flatTernaryExpressions":false,"offsetTernaryExpressions":false,"ignoreComments":false}],
    "@stylistic/semi": ["error","always",{"omitLastInOneLineBlock":true}],
    "@stylistic/quotes": ["warn","single",{"allowTemplateLiterals":true}],
    "@stylistic/object-curly-spacing": ["warn","never"],
    "@stylistic/operator-linebreak": ["warn","before"],
    "@stylistic/eol-last": "warn",
    "@stylistic/spaced-comment": ["warn","always",{"line":{"markers":["*package","!","/",",","="]},"block":{"balanced":true,"markers":["*package","!",",",":","::","flow-include"],"exceptions":["*"]}}],
    "no-new": "warn",
    "@stylistic/no-multiple-empty-lines": ["warn",{"max":2,"maxEOF":0,"maxBOF":0}],
    "@stylistic/space-before-function-paren": ["warn",{"anonymous":"always","named":"never","asyncArrow":"always"}],
    "no-unneeded-ternary": ["error",{"defaultAssignment":false}],
    "@stylistic/quote-props": ["warn","consistent"],
    "dot-notation": ["warn",{"allowKeywords":true,"allowPattern":""}],
    "@stylistic/lines-between-class-members": ["warn","always",{"exceptAfterSingleLine":true}],
    "prefer-const": ["warn",{"destructuring":"any","ignoreReadBeforeAssign":false}],
    "@stylistic/jsx-quotes": ["error","prefer-single"],
    "@stylistic/jsx-closing-bracket-location": ["error","tag-aligned"],
    "@stylistic/jsx-closing-tag-location": "error",
    "@stylistic/jsx-curly-brace-presence": ["error",{"props":"never","children":"never"}],
    "@stylistic/jsx-curly-newline": ["error",{"multiline":"consistent","singleline":"consistent"}],
    "@stylistic/jsx-curly-spacing": ["error",{"attributes":{"when":"never","allowMultiline":true},"children":{"when":"never","allowMultiline":true}}],
    "@stylistic/jsx-equals-spacing": ["error","never"],
    "@stylistic/jsx-first-prop-new-line": ["error","multiline-multiprop"],
    "@stylistic/jsx-indent": ["error",2,{"checkAttributes":false,"indentLogicalExpressions":true}],
    "@stylistic/jsx-indent-props": ["error",2],
    "@stylistic/jsx-pascal-case": ["error",{"allowAllCaps":false}],
    "@stylistic/jsx-props-no-multi-spaces": "error",
    "@stylistic/jsx-tag-spacing": ["error",{"closingSlash":"never","beforeSelfClosing":"always","afterOpening":"never","beforeClosing":"never"}],
    "@stylistic/jsx-wrap-multilines": ["error",{"declaration":"parens-new-line","assignment":"parens-new-line","return":"parens-new-line","arrow":"ignore","condition":"ignore","logical":"ignore","prop":"ignore"}],
    "no-var": "warn",
    "object-shorthand": ["warn","properties"],
    "accessor-pairs": ["error",{"setWithoutGet":true,"enforceForClassMembers":true,"getWithoutSet":false}],
    "@stylistic/array-bracket-spacing": ["error","never"],
    "array-callback-return": ["error",{"allowImplicit":false,"checkForEach":false,"allowVoid":false}],
    "@stylistic/arrow-spacing": ["error",{"before":true,"after":true}],
    "@stylistic/block-spacing": ["error","always"],
    "@stylistic/brace-style": ["error","1tbs",{"allowSingleLine":true}],
    "camelcase": ["error",{"allow":["^UNSAFE_"],"properties":"never","ignoreGlobals":true,"ignoreDestructuring":false,"ignoreImports":false}],
    "@stylistic/comma-spacing": ["error",{"before":false,"after":true}],
    "@stylistic/comma-style": ["error","last"],
    "@stylistic/computed-property-spacing": ["error","never",{"enforceForClassMembers":true}],
    "constructor-super": "error",
    "curly": ["error","multi-line"],
    "default-case-last": "error",
    "@stylistic/dot-location": ["error","property"],
    "eqeqeq": ["error","always",{"null":"ignore"}],
    "@stylistic/function-call-spacing": ["error","never"],
    "@stylistic/generator-star-spacing": ["error",{"before":true,"after":true}],
    "@stylistic/key-spacing": ["error",{"beforeColon":false,"afterColon":true}],
    "@stylistic/keyword-spacing": ["error",{"before":true,"after":true}],
    "@stylistic/multiline-ternary": ["error","always-multiline"],
    "new-cap": ["error",{"newIsCap":true,"capIsNew":false,"properties":true}],
    "@stylistic/new-parens": "error",
    "no-array-constructor": "error",
    "no-async-promise-executor": "error",
    "no-caller": "error",
    "no-case-declarations": "error",
    "no-class-assign": "error",
    "no-compare-neg-zero": "error",
    "no-cond-assign": "error",
    "no-const-assign": "error",
    "no-constant-condition": ["error",{"checkLoops":false}],
    "no-control-regex": "error",
    "no-debugger": "error",
    "no-delete-var": "error",
    "no-dupe-args": "error",
    "no-dupe-class-members": "error",
    "no-dupe-keys": "error",
    "no-duplicate-case": "error",
    "no-useless-backreference": "error",
    "no-empty": ["error",{"allowEmptyCatch":true}],
    "no-empty-character-class": "error",
    "no-empty-pattern": "error",
    "no-eval": "error",
    "no-ex-assign": "error",
    "no-extend-native": "error",
    "no-extra-bind": "error",
    "no-extra-boolean-cast": "error",
    "@stylistic/no-extra-parens": ["error","functions"],
    "no-fallthrough": "error",
    "@stylistic/no-floating-decimal": "error",
    "no-func-assign": "error",
    "no-global-assign": "error",
    "no-implied-eval": "error",
    "no-import-assign": "error",
    "no-invalid-regexp": "error",
    "no-irregular-whitespace": "error",
    "no-iterator": "error",
    "no-labels": ["error",{"allowLoop":false,"allowSwitch":false}],
    "no-lone-blocks": "error",
    "no-loss-of-precision": "error",
    "no-misleading-character-class": "error",
    "no-prototype-builtins": "error",
    "no-useless-catch": "error",
    "@stylistic/no-mixed-operators": ["error",{"groups":[["==","!=","===","!==",">",">=","<","<="],["&&","||"],["in","instanceof"]],"allowSamePrecedence":true}],
    "@stylistic/no-mixed-spaces-and-tabs": "error",
    "@stylistic/no-multi-spaces": "error",
    "no-multi-str": "error",
    "no-new-func": "error",
    "no-object-constructor": "error",
    "no-new-native-nonconstructor": "error",
    "no-new-wrappers": "error",
    "no-obj-calls": "error",
    "no-octal": "error",
    "no-octal-escape": "error",
    "no-proto": "error",
    "no-redeclare": ["error",{"builtinGlobals":false}],
    "no-regex-spaces": "error",
    "no-return-assign": ["error","except-parens"],
    "no-self-assign": ["error",{"props":true}],
    "no-self-compare": "error",
    "no-sequences": "error",
    "no-shadow-restricted-names": "error",
    "no-sparse-arrays": "error",
    "@stylistic/no-tabs": "error",
    "no-template-curly-in-string": "error",
    "no-this-before-super": "error",
    "no-throw-literal": "error",
    "@stylistic/no-trailing-spaces": "error",
    "no-undef": "error",
    "no-undef-init": "error",
    "no-unexpected-multiline": "error",
    "no-unmodified-loop-condition": "error",
    "no-unreachable": "error",
    "no-unreachable-loop": "error",
    "no-unsafe-finally": "error",
    "no-unsafe-negation": "error",
    "no-unused-expressions": ["error",{"allowShortCircuit":true,"allowTernary":true,"allowTaggedTemplates":true,"enforceForJSX":false}],
    "no-unused-vars": ["error",{"args":"none","caughtErrors":"none","ignoreRestSiblings":true,"vars":"all"}],
    "no-use-before-define": ["error",{"functions":false,"classes":false,"variables":false}],
    "no-useless-call": "error",
    "no-useless-computed-key": "error",
    "no-useless-constructor": "error",
    "no-useless-escape": "error",
    "no-useless-rename": "error",
    "no-useless-return": "error",
    "no-void": "error",
    "@stylistic/no-whitespace-before-property": "error",
    "no-with": "error",
    "@stylistic/object-curly-newline": ["error",{"multiline":true,"consistent":true}],
    "@stylistic/object-property-newline": ["error",{"allowAllPropertiesOnSameLine":true}],
    "one-var": ["error",{"initialized":"never"}],
    "@stylistic/padded-blocks": ["error",{"blocks":"never","switches":"never","classes":"never"}],
    "prefer-promise-reject-errors": "error",
    "prefer-regex-literals": ["error",{"disallowRedundantWrapping":true}],
    "@stylistic/rest-spread-spacing": ["error","never"],
    "@stylistic/semi-spacing": ["error",{"before":false,"after":true}],
    "@stylistic/space-before-blocks": ["error","always"],
    "@stylistic/space-in-parens": ["error","never"],
    "@stylistic/space-infix-ops": "error",
    "@stylistic/space-unary-ops": ["error",{"words":true,"nonwords":false}],
    "symbol-description": "error",
    "@stylistic/template-curly-spacing": ["error","never"],
    "@stylistic/template-tag-spacing": ["error","never"],
    "unicode-bom": ["error","never"],
    "use-isnan": ["error",{"enforceForSwitchCase":true,"enforceForIndexOf":true}],
    "valid-typeof": ["error",{"requireStringLiterals":true}],
    "@stylistic/wrap-iife": ["error","any",{"functionPrototypeMethods":true}],
    "@stylistic/yield-star-spacing": ["error","both"],
    "yoda": ["error","never"],
    "import-x/export": "error",
    "import-x/first": "error",
    "import-x/no-absolute-path": ["error",{"esmodule":true,"commonjs":true,"amd":false}],
    "import-x/no-duplicates": "error",
    "import-x/no-named-default": "error",
    "import-x/no-webpack-loader-syntax": "error",
    "n/handle-callback-err": ["error","^(err|error)$"],
    "n/no-callback-literal": "error",
    "n/no-deprecated-api": "error",
    "n/no-exports-assign": "error",
    "n/no-new-require": "error",
    "n/no-path-concat": "error",
    "n/process-exit-as-throw": "error",
    "promise/param-names": "error",
}
```
