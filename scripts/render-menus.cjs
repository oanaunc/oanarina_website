// Run in the deployment checkout so the published pages include the menu
// even before scripts load. Local pages use the same template directly.
const fs = require('node:fs');
const siteMenu = require('../js/site-menu.js');
const socialLinks = require('../js/apps-social.js');

const pages = fs.readdirSync('.').filter(name => name.endsWith('.html'));
const tag = '<script src="js/site-menu.js"></script>';
const write = process.argv.includes('--write');
let rendered = 0;
for (const file of pages) {
  if (file === 'algorithm.html' || file === 'algorithms.html') continue; // Redirects
  const html = fs.readFileSync(file, 'utf8');
  if (html.split(tag).length !== 2) throw new Error(`Expected one menu in ${file}`);
  const result = html
    .replace(tag, () => siteMenu(file))
    .replace('<script src="js/apps-social.js"></script>', () => socialLinks);
  if (write) fs.writeFileSync(file, result);
  rendered++;
}
console.log(`${write ? 'Rendered' : 'Checked'} ${rendered} menus.`);
