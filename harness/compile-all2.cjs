const path = require('path'), fs = require('fs');
const root = '<eufemia checkout>/packages/dnb-eufemia';
const sass = require(require.resolve('sass', { paths: [root] }));
const opts = { loadPaths: [path.join(root, 'node_modules'), path.join(root, '../../node_modules')], silenceDeprecations: ['import', 'global-builtin', 'legacy-js-api'], quietDeps: true, logger: { warn() {}, debug() {} } };
const base = fs.readdirSync(path.join(root, 'src/style')).filter(f => /^dnb-ui-.*\.scss$/.test(f)).map(f => 'src/style/' + f);
fs.mkdirSync(process.env.OUT || 'css', { recursive: true });
const themes = fs.readdirSync(path.join(root, 'src/style/themes')).filter(t => fs.existsSync(path.join(root, 'src/style/themes', t, `${t}-theme-components.scss`)));
for (const t of themes) {
  const files = fs.readdirSync(path.join(root, 'src/style/themes', t)).filter(f => f.endsWith('.scss') && f.startsWith(t + '-theme-')).map(f => `src/style/themes/${t}/${f}`);
  let css = '';
  for (const f of [...base, ...files]) { try { css += `/* FILE ${f} */\n` + sass.compile(path.join(root, f), opts).css + '\n'; } catch (e) { console.log('ERR', f, e.message.split('\n')[0]); } }
  fs.writeFileSync(`${process.env.OUT || 'css'}/${t}.css`, css); console.log(t, files.length + base.length, 'files', css.length);
}
