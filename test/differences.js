// Záměrné rozdíly proti 2.1.1. Cokoli mimo tento soubor je chyba.

const formatting = new Set(`array-bracket-spacing arrow-spacing block-spacing brace-style comma-dangle comma-spacing
    comma-style computed-property-spacing dot-location eol-last func-call-spacing generator-star-spacing indent
    key-spacing keyword-spacing lines-between-class-members multiline-ternary new-parens no-extra-parens
    no-floating-decimal no-mixed-operators no-mixed-spaces-and-tabs no-multi-spaces no-multiple-empty-lines no-tabs
    no-trailing-spaces no-whitespace-before-property object-curly-newline object-curly-spacing object-property-newline
    operator-linebreak padded-blocks quote-props quotes rest-spread-spacing semi semi-spacing space-before-blocks
    space-before-function-paren space-in-parens space-infix-ops space-unary-ops spaced-comment template-curly-spacing
    template-tag-spacing wrap-iife yield-star-spacing jsx-quotes`.split(/\s+/));

const renamed = {
    'func-call-spacing': '@stylistic/function-call-spacing',
    'no-new-object': 'no-object-constructor',
    'no-new-symbol': 'no-new-native-nonconstructor',
};

/** Formátovací pravidla z eslint-plugin-react, která převzal @stylistic */
const stylisticJsx = new Set(`closing-bracket-location closing-tag-location curly-brace-presence curly-newline
    curly-spacing equals-spacing first-prop-new-line indent-props pascal-case tag-spacing
    wrap-multilines`.split(/\s+/).map((name) => `react/jsx-${name}`));

function mapRule(name) {
    if (name in renamed) {
        return renamed[name];
    }
    if (formatting.has(name)) {
        return `@stylistic/${name}`;
    }
    if (stylisticJsx.has(name)) {
        return name.replace('react/', '@stylistic/');
    }
    return name.replace(/^import\//, 'import-x/');
}

/** Nahrazená @stylistic/indent a @stylistic/no-multi-spaces */
const replaced = new Set(['react/jsx-indent', 'react/jsx-props-no-multi-spaces']);

/** Pravidla, jejichž volby se zapisují jinak */
const changedOptions = {
    // 2.x měla 2 mezery, což si odporovalo s indent 4
    '@stylistic/jsx-indent-props': ['error', 4],
    '@stylistic/quotes': ['warn', 'single', {allowTemplateLiterals: 'always'}],
    // allowMultiplePropertiesPerLine byl starší alias allowAllPropertiesOnSameLine
    '@stylistic/object-property-newline': ['error', {allowAllPropertiesOnSameLine: true}],
};

/** Hlášky, které nová konfigurace proti 2.1.1 nemá / má navíc: `soubor:řádek pravidlo závažnost` */
const jsxReferences = Number.parseInt(require('eslint/package.json').version, 10) >= 10;

/** Hlášky, které nová konfigurace s /react proti 2.1.1 nemá / má navíc: `soubor:řádek pravidlo závažnost` */
const missingMessages = [
    // props odsazené o 4 byly v 2.x chyba, teď jsou správně
    'view.jsx:7 @stylistic/jsx-indent-props 2',
    'view.jsx:8 @stylistic/jsx-indent-props 2',
    'view.jsx:17 @stylistic/jsx-indent-props 2',
];
const extraMessages = [
    // @stylistic/indent hlásí i řádek odsazený směsí tabulátoru a mezer
    'misc.js:23 @stylistic/indent 1',
    // ESLint 10 hlásí nedefinovanou komponentu i sám, vedle react/jsx-no-undef
    ...(jsxReferences ? ['component.jsx:33 no-undef 2', 'view.jsx:10 no-undef 2', 'view.jsx:20 no-undef 2'] : []),
];

module.exports = {mapRule, replaced, jsxReferences, changedOptions, missingMessages, extraMessages};
