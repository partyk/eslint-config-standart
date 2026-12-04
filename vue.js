const vue = require('eslint-plugin-vue');

module.exports = [
    // flat/essential pouští vue/* pravidla na všechny soubory, 2.x je mělo jen na .vue
    ...vue.configs['flat/essential'].map((config) => (
        config.rules && !config.files
            ? {...config, files: ['**/*.vue']}
            : config
    )),
    {
        name: 'partyk/vue',
        files: ['**/*.vue'],
        rules: {
            'vue/html-indent': ['warn', 4, {attribute: 2}],
            'vue/multi-word-component-names': 'off',
            'vue/no-reserved-component-names': 'off',
            'vue/script-indent': ['warn', 4, {baseIndent: 0, switchCase: 1}],
        },
    },
];
