// Zaznamená hlášky a účinná pravidla staré konfigurace (2.1.1 + .eslintrc z webpack5).
// Spouští se z adresáře mimo repo, kde je nainstalovaný ESLint 8 a 2.1.1 a leží kopie .eslintrc a .babelrc:
//   node record-old.js <cesta k repu>
const fs = require('fs');
const path = require('path');

const cwd = process.cwd();
const repo = path.resolve(process.argv[2]);
const {ESLint} = require(require.resolve('eslint', {paths: [cwd]}));

const fixtures = path.join(repo, 'test/fixtures');
const work = path.join(cwd, 'fixtures');

async function main() {
    fs.rmSync(work, {recursive: true, force: true});
    fs.cpSync(fixtures, work, {recursive: true});

    // babel preset-env JSX neparsuje, pro .jsx proto espree
    const jsx = {
        files: ['*.jsx'],
        parser: require.resolve('espree', {paths: [cwd]}),
        parserOptions: {ecmaVersion: 'latest', ecmaFeatures: {jsx: true}},
    };
    const eslint = new ESLint({
        cwd,
        useEslintrc: false,
        overrideConfigFile: path.join(cwd, '.eslintrc'),
        overrideConfig: {overrides: [jsx]},
    });
    const results = await eslint.lintFiles(['fixtures/**/*.{js,jsx,vue}']);
    const messages = [];
    const fatal = [];

    for (const result of results) {
        for (const m of result.messages) {
            const file = path.relative(work, result.filePath);
            if (m.fatal) {
                fatal.push(`${file}:${m.line} ${m.message}`);
            } else {
                messages.push({file, line: m.line, rule: m.ruleId, severity: m.severity});
            }
        }
    }
    if (fatal.length) {
        throw new Error(fatal.join('\n'));
    }
    messages.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.rule.localeCompare(b.rule));

    const rules = {};
    for (const ext of ['js', 'vue']) {
        rules[ext] = (await eslint.calculateConfigForFile(path.join(work, `valid.${ext}`))).rules;
    }

    const lines = (list) => '[\n' + list.map((item) => '    ' + JSON.stringify(item)).join(',\n') + '\n]\n';
    fs.writeFileSync(path.join(repo, 'test/reference/messages-2.1.1.json'), lines(messages));
    fs.writeFileSync(path.join(repo, 'test/reference/rules-2.1.1.json'), JSON.stringify(rules, null, 1) + '\n');
    console.log(messages.length, 'hlášek,', new Set(messages.map((m) => m.rule)).size, 'pravidel');
}

main().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
