// Run in the deployment checkout so the published pages include the menu
// even before scripts load. Local pages use the same template directly.
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const siteMenu = require('../js/site-menu.js');
const socialLinks = require('../js/apps-social.js');

// The host caches CSS for a week. Refresh the header styles when they change.
const experienceVersion = createHash('sha256')
  .update(fs.readFileSync('css/experience.css')).digest('hex').slice(0, 12);

const pages = fs.readdirSync('.').filter(name => name.endsWith('.html'));
// Redirects and standalone app pages have no shared navigation.
const standalone = new Set([
  'algorithm.html', 'algorithms.html',
  'cardscastleprivacy.html', 'cardscastlesupport.html',
  'swipethenewsprivacy.html', 'swipethenewssupport.html',
  'resumebuilderprivacy.html', 'resumebuilderreview.html',
  'resumebuildersupport.html', 'resumebuilderterms.html',
]);
const tag = '<script src="js/site-menu.js"></script>';
const write = process.argv.includes('--write');
let rendered = 0;
for (const file of pages) {
  if (standalone.has(file)) continue;
  const html = fs.readFileSync(file, 'utf8');
  if (html.split(tag).length !== 2) throw new Error(`Expected one menu in ${file}`);
  const result = html
    .replace('href="css/experience.css"', `href="css/experience.css?v=${experienceVersion}"`)
    .replace(tag, () => siteMenu(file))
    .replace('<script src="js/apps-social.js"></script>', () => socialLinks);
  if (write) fs.writeFileSync(file, result);
  rendered++;
}
console.log(`${write ? 'Rendered' : 'Checked'} ${rendered} menus.`);
