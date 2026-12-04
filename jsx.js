const stylistic = require('@stylistic/eslint-plugin');

module.exports = [
    {
        name: 'partyk/jsx',
        files: ['**/*.{jsx,tsx}'],
        plugins: {
            '@stylistic': stylistic,
        },
        languageOptions: {
            parserOptions: {
                ecmaFeatures: {jsx: true},
            },
        },
        rules: {
            // náhrada za zastaralé jsx-indent a jsx-props-no-multi-spaces
            '@stylistic/indent': [
                'warn',
                4,
                {SwitchCase: 1, flatTernaryExpressions: false, offsetTernaryExpressions: false, ignoreComments: false},
            ],
            '@stylistic/no-multi-spaces': 'error',

            '@stylistic/jsx-quotes': ['error', 'prefer-single'],
            '@stylistic/jsx-closing-bracket-location': ['error', 'tag-aligned'],
            '@stylistic/jsx-closing-tag-location': 'error',
            '@stylistic/jsx-curly-brace-presence': ['error', {props: 'never', children: 'never'}],
            '@stylistic/jsx-curly-newline': ['error', {multiline: 'consistent', singleline: 'consistent'}],
            '@stylistic/jsx-curly-spacing': [
                'error',
                {attributes: {when: 'never', allowMultiline: true}, children: {when: 'never', allowMultiline: true}},
            ],
            '@stylistic/jsx-equals-spacing': ['error', 'never'],
            '@stylistic/jsx-first-prop-new-line': ['error', 'multiline-multiprop'],
            '@stylistic/jsx-indent-props': ['error', 4],
            '@stylistic/jsx-pascal-case': ['error', {allowAllCaps: false}],
            '@stylistic/jsx-tag-spacing': [
                'error',
                {closingSlash: 'never', beforeSelfClosing: 'always', afterOpening: 'never', beforeClosing: 'never'},
            ],
            '@stylistic/jsx-wrap-multilines': [
                'error',
                {
                    declaration: 'parens-new-line',
                    assignment: 'parens-new-line',
                    return: 'parens-new-line',
                    arrow: 'ignore',
                    condition: 'ignore',
                    logical: 'ignore',
                    prop: 'ignore',
                },
            ],
        },
    },
];
