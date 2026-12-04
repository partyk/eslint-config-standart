const {fixupPluginRules} = require('@eslint/compat');
const react = require('eslint-plugin-react');
const jsx = require('./jsx');

// eslint-plugin-react používá API, které ESLint 10 odstranil, fixupPluginRules ho doplní
const plugin = fixupPluginRules(react);

module.exports = [
    ...jsx,
    {
        name: 'partyk/react',
        files: ['**/*.{jsx,tsx}'],
        plugins: {
            react: plugin,
        },
        settings: {
            // 'detect' ani vyšší verzi si projekt může nastavit sám
            react: {version: '17'},
            linkComponents: ['Link'],
        },
        rules: {
            'react/jsx-boolean-value': 'error',
            'react/jsx-fragments': ['error', 'syntax'],
            'react/jsx-handler-names': 'error',
            'react/jsx-key': ['error', {checkFragmentShorthand: true}],
            'react/jsx-no-comment-textnodes': 'error',
            'react/jsx-no-duplicate-props': 'error',
            'react/jsx-no-target-blank': ['error', {enforceDynamicLinks: 'always'}],
            'react/jsx-no-undef': ['error', {allowGlobals: true}],
            'react/jsx-uses-react': 'error',
            'react/jsx-uses-vars': 'error',
            'react/no-children-prop': 'error',
            'react/no-danger-with-children': 'error',
            'react/no-deprecated': 'error',
            'react/no-direct-mutation-state': 'error',
            'react/no-find-dom-node': 'error',
            'react/no-is-mounted': 'error',
            'react/no-render-return-value': 'error',
            'react/no-string-refs': ['error', {noTemplateLiterals: true}],
            'react/no-unescaped-entities': ['error', {forbid: ['>', '}']}],
            'react/require-render-return': 'error',
            'react/self-closing-comp': 'error',
        },
    },
];
