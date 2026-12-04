const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const {ESLint} = require('eslint');
const globals = require('globals');

const base = require('..');
const vue = require('../vue');
const jsx = require('../jsx');
const react = require('../react');
const {mapRule, replaced, changedOptions, extraMessages, missingMessages} = require('./differences');
const oldMessages = require('./reference/messages-2.1.1.json');
const oldRules = require('./reference/rules-2.1.1.json');

const fixtures = path.join(__dirname, 'fixtures');
const nodeFiles = {files: ['node/**'], languageOptions: {globals: globals.node}};

function createESLint(config) {
    return new ESLint({cwd: fixtures, overrideConfigFile: true, overrideConfig: config});
}

async function lint(config, patterns) {
    const results = await createESLint(config).lintFiles(patterns);

    return results.flatMap((result) => result.messages.map((message) => {
        assert.ok(!message.fatal, `${result.filePath}:${message.line} ${message.message}`);

        return {
            file: path.relative(fixtures, result.filePath).replaceAll(path.sep, '/'),
            line: message.line,
            rule: message.ruleId,
            severity: message.severity,
        };
    }));
}

const toKey = (m) => `${m.file}:${m.line} ${m.rule} ${m.severity}`;

/** Rozdíl dvou seznamů s opakováním */
function subtract(from, what) {
    const rest = [...what];

    return from.filter((item) => {
        const index = rest.indexOf(item);
        if (index === -1) {
            return true;
        }
        rest.splice(index, 1);
        return false;
    });
}

function normalize(entry) {
    const [severity, ...options] = [].concat(entry);

    return [{off: 0, warn: 1, error: 2}[severity] ?? severity, ...options];
}

test('hlášky odpovídají 2.1.1', async () => {
    const actual = (await lint([...base, ...vue, ...react, nodeFiles], ['**/*.{js,jsx,vue}'])).map(toKey);
    const expected = oldMessages
        .filter((m) => !replaced.has(m.rule))
        .map((m) => toKey({...m, rule: mapRule(m.rule)}));

    assert.deepEqual({
        missing: subtract(expected, actual).sort(),
        extra: subtract(actual, expected).sort(),
    }, {
        missing: [...missingMessages].sort(),
        extra: [...extraMessages].sort(),
    });
});

for (const ext of ['js', 'vue']) {
    test(`všechna pravidla 2.1.1 mají v .${ext} stejnou závažnost a volby`, async () => {
        const config = await createESLint([...base, ...vue]).calculateConfigForFile(`valid.${ext}`);

        for (const [name, entry] of Object.entries(oldRules[ext])) {
            if (name.startsWith('react/') || name.startsWith('jsx-')) {
                continue;
            }
            const newName = mapRule(name);
            assert.ok(config.rules[newName], `chybí ${newName}`);

            const [severity, ...options] = normalize(config.rules[newName]);
            const [oldSeverity, ...oldOptions] = normalize(changedOptions[newName] ?? entry);
            assert.equal(severity, oldSeverity, `závažnost ${newName}`);
            // ESLint doplňuje k volbám výchozí hodnoty, porovnávají se jen volby ze snímku
            if (severity !== 0) {
                oldOptions.forEach((option, i) => assertContains(options[i], option, newName));
            }
        }
    });
}

function assertContains(actual, expected, name) {
    if (expected && typeof expected === 'object' && !Array.isArray(expected)) {
        for (const [key, value] of Object.entries(expected)) {
            assertContains(actual?.[key], value, `${name}.${key}`);
        }
    } else {
        assert.deepEqual(actual, expected, `volby ${name}`);
    }
}

test('jsx a react pravidla 2.1.1 mají v .jsx náhradu se stejnou závažností a volbami', async () => {
    const config = await createESLint([...base, ...react]).calculateConfigForFile('view.jsx');
    const names = Object.keys(oldRules.js).filter((name) => /^(react\/|jsx-)/.test(name) && !replaced.has(name));

    for (const name of names) {
        const newName = mapRule(name);
        const [severity, ...options] = normalize(config.rules[newName] ?? 0);
        const [oldSeverity, ...oldOptions] = normalize(changedOptions[newName] ?? oldRules.js[name]);
        assert.equal(severity, oldSeverity, `závažnost ${newName}`);
        oldOptions.forEach((option, i) => assertContains(options[i], option, newName));
    }
});

test('náhrada za jsx-indent a jsx-props-no-multi-spaces je v .jsx zapnutá', async () => {
    const config = await createESLint([...base, ...jsx]).calculateConfigForFile('view.jsx');

    assert.ok(normalize(config.rules['@stylistic/indent'])[0] > 0);
    assert.ok(normalize(config.rules['@stylistic/no-multi-spaces'])[0] > 0);
});

test('React je bez exportu /react vypnutý', async () => {
    const config = await createESLint([...base, ...vue, ...jsx]).calculateConfigForFile('view.jsx');

    assert.deepEqual(Object.keys(config.rules).filter((name) => name.startsWith('react/')), []);
});

test('s /react je import React použitý a chybějící komponenta se hlásí', async () => {
    const messages = await lint([...base, ...react], ['view.jsx']);

    assert.ok(!messages.some((m) => m.rule === 'no-unused-vars' && m.line <= 2));
    assert.ok(messages.some((m) => m.rule === 'react/jsx-no-undef' && m.line === 20));
});

test('správné příklady jsou bez hlášek', async () => {
    assert.deepEqual(await lint([...base, ...vue], ['valid.js', 'valid.vue']), []);
});

test('vue/* pravidla neběží na .js', async () => {
    const config = await createESLint([...base, ...vue]).calculateConfigForFile('valid.js');

    assert.deepEqual(Object.keys(config.rules).filter((name) => name.startsWith('vue/')), []);
});

test('bez zapnutých Node globals hlásí require jako no-undef', async () => {
    const messages = await lint(base, ['node/server.js']);

    assert.ok(messages.some((m) => m.rule === 'no-undef'));
});

test('ESLint sám pozná použití a chybějící definici v JSX', async (t) => {
    if (Number.parseInt(ESLint.version, 10) < 10) {
        return t.skip('ESLint 9 reference v JSX nesleduje');
    }
    const messages = await lint([...base, ...jsx], ['view.jsx']);
    const lines = (rule) => messages.filter((m) => m.rule === rule).map((m) => m.line);

    // řádek 1 je `import React`: jsx-uses-react náhradu nemá, řádek 2 je komponenta použitá v JSX
    assert.deepEqual(lines('no-unused-vars').filter((line) => line <= 2), [1]);
    assert.ok(lines('no-undef').includes(20));
});
