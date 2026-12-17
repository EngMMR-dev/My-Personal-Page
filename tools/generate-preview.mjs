// Build a self-contained local preview from the same Angular production app.
import { execFileSync } from 'node:child_process';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const build = new URL('dist/portfolio/browser/', root);
execFileSync(process.execPath, [fileURLToPath(new URL('node_modules/@angular/cli/bin/ng.js', root)), 'build'], {
  cwd: fileURLToPath(root), stdio: 'inherit'
});
let html = await readFile(new URL('index.html', build), 'utf8');
const svgData = async name => 'data:image/svg+xml;base64,' + (await readFile(new URL(name, build))).toString('base64');
const profile = 'data:image/png;base64,' + (await readFile(new URL('profile.png', build))).toString('base64');
const favicon = await svgData('favicon.svg');
const drone = 'data:image/jpeg;base64,' + (await readFile(new URL('skills/drone-flight.jpg', build))).toString('base64');
const plant = await svgData('illustrations/chemical-plant.svg');
const media = await Promise.all([
  ['media/bioreactor.mp4', 'video/mp4'],
  ['media/bioreactor-poster.jpg', 'image/jpeg']
].map(async ([name, type]) => [
  name, 'data:' + type + ';base64,' + (await readFile(new URL(name, build))).toString('base64')
]));
const integrationIcons = await Promise.all((await readdir(new URL('integrations/', build)))
  .filter(name => name.endsWith('.svg')).map(async name => {
    const path = 'integrations/' + name;
    return [path, await svgData(path)];
  }));
const galleryImages = await Promise.all((await readdir(new URL('gallery/', build))).filter(name => /\.(jpg|webp)$/.test(name)).map(async name => [
  'gallery/' + name, 'data:image/' + (name.endsWith('.webp') ? 'webp' : 'jpeg') + ';base64,' + (await readFile(new URL('gallery/' + name, build))).toString('base64')
]));
html = html.replace(/<base[^>]*>/g, '').replace(/<noscript>[\s\S]*?<\/noscript>/g, '');
html = html.replace('href="favicon.svg"', 'href="' + favicon + '"');
const styles = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)];
for (const match of styles) {
  const css = await readFile(new URL(match[1], build), 'utf8');
  html = html.replace(match[0], '<style>' + css + '</style>');
}
const scripts = [...html.matchAll(/<script\b[^>]*src="([^"]+\.js)"[^>]*><\/script>/g)];
for (const match of scripts) {
  let js = (await readFile(new URL(match[1], build), 'utf8'))
    .replaceAll('profile.png', profile).replaceAll('skills/drone-flight.jpg', drone)
    .replaceAll('illustrations/chemical-plant.svg', plant).replace(/<\/script/gi, '<\\/script');
  for (const [name, data] of [...galleryImages, ...media, ...integrationIcons]) js = js.replaceAll(name, data);
  html = html.replace(match[0], () => '<script type="module">' + js + '</script>');
}
await writeFile(new URL('preview.html', root), html, 'utf8');
