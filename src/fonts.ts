import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Fonts are bundled in public/fonts (SIL Open Font License) so renders work offline.
export const titleFont = 'Cinzel';
export const bodyFont = 'Inter';

const fonts: [string, string, string][] = [
  [titleFont, '400', 'cinzel-latin-400-normal.woff2'],
  [titleFont, '700', 'cinzel-latin-700-normal.woff2'],
  [bodyFont, '300', 'inter-latin-300-normal.woff2'],
  [bodyFont, '500', 'inter-latin-500-normal.woff2'],
  [bodyFont, '700', 'inter-latin-700-normal.woff2'],
];

for (const [family, weight, file] of fonts) {
  loadFont({family, weight, url: staticFile(`fonts/${file}`), format: 'woff2'});
}
